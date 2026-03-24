import { after } from "next/server";
import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";
import { logChatInteraction } from "@/lib/logging";
import fs from "fs";
import path from "path";

// Convert UIMessage[] (parts-based) → CoreMessage[] (content string)
function toCoreMessages(uiMessages) {
  return uiMessages
    .filter((m) => m.role === "user" || m.role === "assistant")
    .map((m) => ({
      role: m.role,
      content: (m.parts ?? [])
        .filter((p) => p.type === "text")
        .map((p) => p.text)
        .join(""),
    }))
    .filter((m) => m.content.length > 0);
}

// Cache dataset at module level (read once, not on every request)
const datasetPath = path.join(process.cwd(), "src", "data", "dataset.txt");
const dataset = fs.existsSync(datasetPath)
  ? fs.readFileSync(datasetPath, "utf-8")
  : "";

if (!process.env.NVIDIA_NIM_KEY) {
  console.warn("NVIDIA_NIM_KEY is not set. Chat API will not work.");
}

// Initialize the OpenAI provider with NVIDIA's endpoint
const nvidia = createOpenAI({
  baseURL: "https://integrate.api.nvidia.com/v1",
  apiKey: process.env.NVIDIA_NIM_KEY,
});

// Simple in-memory rate limiter
const rateLimit = new Map();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 20; // requests per window

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || now - entry.start > RATE_LIMIT_WINDOW) {
    rateLimit.set(ip, { start: now, count: 1 });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT_MAX;
}

// Split text into chunks of ~5 words each for natural streaming
function chunkText(text, wordsPerChunk = 5) {
  const words = text.split(/(\s+)/);
  const chunks = [];
  let current = "";
  let wordCount = 0;

  for (const segment of words) {
    current += segment;
    if (segment.trim()) wordCount++;
    if (wordCount >= wordsPerChunk) {
      chunks.push(current);
      current = "";
      wordCount = 0;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

export const maxDuration = 60;

export async function POST(req) {
  try {
    if (!process.env.NVIDIA_NIM_KEY) {
      return new Response(
        JSON.stringify({ error: "Chat service is not configured" }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      );
    }

    // Rate limiting
    const ip = req.headers.get("x-forwarded-for") ?? "unknown";
    if (isRateLimited(ip)) {
      return new Response(
        JSON.stringify({ error: "Too many requests. Please slow down." }),
        { status: 429, headers: { "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const { messages } = body;

    // Input validation
    if (!Array.isArray(messages) || messages.length === 0) {
      return new Response(
        JSON.stringify({ error: "Invalid messages format" }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Limit conversation history to last 20 messages
    const trimmedMessages = messages.slice(-20);

    const systemPrompt = `You are Shankar's personal AI Assistant. Answer questions about Shankar based ONLY on the dataset below.

${dataset}

Rules:
- Be polite, professional, and concise.
- Use markdown formatting (bold, lists) for readability.
- Keep responses to 3-5 sentences or a short list. Do not write essays.
- Never invent information not in the dataset.
- If asked something unrelated, politely redirect to Shankar's professional profile.
`;

    // Use generateText for reliable responses (NVIDIA NIM streaming can drop)
    const { text } = await generateText({
      model: nvidia.chat("meta/llama-3.1-8b-instruct"),
      system: systemPrompt,
      messages: toCoreMessages(trimmedMessages),
      maxTokens: 512,
    });

    // Extract the latest user question for logging
    const userId = req.headers.get("x-mimi-uid") || "anonymous";
    const userAgent = req.headers.get("user-agent") || "";
    const lastUserMessage = [...messages]
      .reverse()
      .find((m) => m.role === "user");
    const question = lastUserMessage
      ? (lastUserMessage.parts ?? [])
          .filter((p) => p.type === "text")
          .map((p) => p.text)
          .join("")
      : "";

    // Log interaction to Neon DB after response is sent (non-blocking)
    after(logChatInteraction({ userId, question, answer: text, ip, userAgent }));

    // Stream response in small chunks for a smooth typing flow
    const chunks = chunkText(text, 2);

    const stream = new ReadableStream({
      async pull(controller) {
        const encoder = new TextEncoder();
        const send = (data) =>
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify(data)}\n\n`)
          );

        send({ type: "start" });
        send({ type: "start-step" });
        send({ type: "text-start", id: "0" });

        for (const chunk of chunks) {
          send({ type: "text-delta", id: "0", delta: chunk });
          await new Promise((r) => setTimeout(r, 60));
        }

        send({ type: "text-end", id: "0" });
        send({ type: "finish-step" });
        send({ type: "finish", finishReason: "stop" });
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Vercel-AI-UI-Message-Stream": "v1",
      },
    });
  } catch (error) {
    console.error("Error in chat route:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate response" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
