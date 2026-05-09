import { NextResponse } from "next/server";
import { profile } from "@/lib/profile";

export async function GET() {
  return NextResponse.json({ suggestions: profile.terminal.suggestions });
}
