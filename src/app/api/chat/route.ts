import { NextResponse } from "next/server";
import { profile } from "@/lib/profile";
import { buildSystemPrompt } from "@/lib/knowledge";

// To enable the real LLM:
//   1. npm install @anthropic-ai/sdk
//   2. Set ANTHROPIC_API_KEY in .env.local
//   3. Replace the stubbed body below with:
//
//      import Anthropic from "@anthropic-ai/sdk";
//      const client = new Anthropic();
//      const response = await client.messages.create({
//        model: "claude-haiku-4-5",
//        max_tokens: 400,
//        system: buildSystemPrompt(profile),
//        messages,
//      });
//      return NextResponse.json(response);
//
//   4. Uncomment the rate-limit block below before exposing publicly.

type ChatMessage = { role: "user" | "assistant"; content: string };
type ChatBody = { messages: ChatMessage[] };

// const rateLimits = new Map<string, { count: number; resetAt: number }>();
// function checkRateLimit(ip: string): boolean {
//   const now = Date.now();
//   const window = 60 * 60 * 1000; // 1h
//   const max = 20;
//   const entry = rateLimits.get(ip);
//   if (!entry || entry.resetAt < now) {
//     rateLimits.set(ip, { count: 1, resetAt: now + window });
//     return true;
//   }
//   if (entry.count >= max) return false;
//   entry.count += 1;
//   return true;
// }

export async function POST(req: Request) {
  let body: ChatBody;
  try {
    body = (await req.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    return NextResponse.json(
      { error: "messages array required" },
      { status: 400 }
    );
  }

  // Touch the imports so they aren't tree-shaken before the LLM is wired up.
  void buildSystemPrompt(profile);

  // Simulate latency so the UI shows the loading state.
  await new Promise((r) => setTimeout(r, 400));

  return NextResponse.json({
    content: [
      {
        type: "text",
        text: `Hey! I'm ${profile.name}'s AI assistant — but I'm not wired up to a real model yet. The frontend, API contract, and knowledge base are all ready, so flipping me on is a one-file change in /api/chat.`,
      },
    ],
  });
}
