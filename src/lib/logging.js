import { getDb } from "./db";

export async function logChatInteraction({
  userId,
  question,
  answer,
  ip,
  userAgent,
}) {
  try {
    const sql = getDb();
    if (!sql) return;

    await sql`
      INSERT INTO chat_logs (user_id, user_question, ai_answer, ip_address, user_agent)
      VALUES (${userId}, ${question}, ${answer}, ${ip}, ${userAgent})
    `;
  } catch (error) {
    console.error("Chat logging error:", error);
  }
}
