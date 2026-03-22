# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Shankar S with an AI-powered chatbot. Built with Next.js 16 (App Router), React 19, MUI v7, and Framer Motion. The chatbot uses the Vercel AI SDK connected to NVIDIA NIM (Llama 3.1-8B).

## Commands

- `npm run dev` — Start dev server at http://localhost:3000
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint (flat config, v9)

No test framework is configured.

## Architecture

**Routing (App Router):**
- `/` — Main portfolio page with all sections rendered sequentially
- `/chat` — AI chatbot interface
- `/api/chat` — POST endpoint for AI chat (SSE streaming)

**Data flow:**
- `src/data/resume.js` is the single source of truth for all portfolio content. All section components import from here.
- `src/data/dataset.txt` is the plain-text resume context fed to the AI model via the `/api/chat` route.

**Theme system:**
- `src/app/providers.js` manages dark/light mode via React Context (`ThemeContext`)
- `src/app/theme.js` defines the MUI theme (palette, typography, component overrides) for both modes

**AI integration:**
- `/api/chat` route uses `@ai-sdk/openai` as an adapter to call NVIDIA NIM's hosted Llama model
- Chat UI (`/chat`) uses `useChat` hook from `@ai-sdk/react` for streaming
- `MarkdownRenderer` component converts AI markdown responses into styled MUI components
- Requires `NVIDIA_NIM_KEY` in `.env.local`

**Path alias:** `@/*` maps to `./src/*` (configured in `jsconfig.json`)
