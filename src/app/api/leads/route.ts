import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leadSchema";

const rateBucket = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 8;
  const now = Date.now();
  const hits = rateBucket.get(ip) ?? [];
  const recentHits = hits.filter((t) => now - t < windowMs);
  recentHits.push(now);
  rateBucket.set(ip, recentHits);
  return recentHits.length > maxRequests;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, message: "Too many submissions. Please try again later." },
        { status: 429 },
      );
    }

    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: "Invalid form payload.", issues: parsed.error.issues },
        { status: 400 },
      );
    }

    const webhook = process.env.LEADS_WEBHOOK_URL;
    if (!webhook) {
      return NextResponse.json(
        { ok: false, message: "LEADS_WEBHOOK_URL is not configured." },
        { status: 500 },
      );
    }

    const lead = {
      ...parsed.data,
      source: "zenith-website",
      submittedAt: new Date().toISOString(),
    };

    const webhookRes = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(lead),
      cache: "no-store",
    });

    if (!webhookRes.ok) {
      return NextResponse.json(
        { ok: false, message: "Lead capture webhook failed." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, message: "Lead submitted successfully." });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unexpected server error while submitting lead." },
      { status: 500 },
    );
  }
}
