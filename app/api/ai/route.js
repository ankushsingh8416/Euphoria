import { NextResponse } from "next/server";

// Server-side Gemini proxy so the API key never ships to the browser.
// ponytail: no rate limit — add one (e.g. Upstash) if the public support chat gets abused.
export async function POST(req) {
  const { prompt } = await req.json().catch(() => ({}));
  if (!prompt || typeof prompt !== "string" || prompt.length > 2000) {
    return NextResponse.json({ error: "Prompt is required (max 2000 chars)" }, { status: 400 });
  }
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: "AI is not configured" }, { status: 503 });
  }

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    }
  );
  const data = await res.json().catch(() => ({}));
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!res.ok || !text) {
    console.error("Gemini error:", res.status, data?.error?.message);
    return NextResponse.json({ error: "AI request failed" }, { status: 502 });
  }
  return NextResponse.json({ text });
}
