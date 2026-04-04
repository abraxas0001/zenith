import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/leadSchema";

const rateBucket = new Map<string, number[]>();

async function sendWithRetry(url: string, payload: unknown) {
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
      });

      if (response.ok) {
        return;
      }

      lastError = new Error(`Webhook status ${response.status}`);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error("Unknown webhook error");
    }

    await new Promise((resolve) => setTimeout(resolve, 180 * attempt));
  }

  throw lastError ?? new Error("Webhook failed");
}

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

    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Lead submitted successfully." });
    }

    const webhook = process.env.LEADS_WEBHOOK_URL;
    if (!webhook) {
      return NextResponse.json(
        { ok: false, message: "LEADS_WEBHOOK_URL is not configured." },
        { status: 500 },
      );
    }

    const lead = {
      name: parsed.data.name,
      phone: parsed.data.phone,
      interest: parsed.data.interest,
      preferredVisitDay: parsed.data.preferredVisitDay,
      source: "zenith-website",
      submittedAt: new Date().toISOString(),
    };

    await sendWithRetry(webhook, lead);

    return NextResponse.json({ ok: true, message: "Lead submitted successfully." });
  } catch (error) {
    console.error("Lead submission error", error);
    return NextResponse.json(
      { ok: false, message: "Unexpected server error while submitting lead." },
      { status: 500 },
    );
  }
}
