import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { inquirySchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req);
  const limited = rateLimit(`contact:${ip}`);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many messages — please try again in a few minutes." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Honeypot tripped → pretend success so bots learn nothing
    if (fieldErrors.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "Please check the form.", fieldErrors }, { status: 422 });
  }

  const { website: _hp, ...data } = parsed.data;
  try {
    await db.createInquiry({
      name: data.name,
      email: data.email,
      company: data.company || null,
      project_type: data.project_type || null,
      budget: data.budget || null,
      message: data.message,
      source: req.headers.get("referer"),
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[contact] failed to save inquiry", err);
    return NextResponse.json(
      { ok: false, error: "Couldn’t send right now — please email me directly." },
      { status: 500 }
    );
  }
}
