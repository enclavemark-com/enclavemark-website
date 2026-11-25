import { NextResponse } from "next/server";
import { LEAD_TYPES, validateLead, type LeadType } from "@/lib/leads/spec";
import { buildLead, notifyTeam, rateLimit, sendThankYou, storeLead, verifyTurnstile } from "@/lib/leads/server";

const MIN_FILL_MS = 2500; // humans take longer than this to fill a form

function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: Request) {
  const ip = clientIp(req);
  if (!rateLimit(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const type = body.type as LeadType;
  if (!LEAD_TYPES.includes(type)) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Spam traps: a hidden honeypot field and an impossibly fast submission.
  // Bots get a normal-looking success so they don't retry.
  const startedAt = Number(body.startedAt);
  if (body.website_url || (Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS)) {
    return NextResponse.json({ ok: true });
  }

  if (!(await verifyTurnstile(body.turnstileToken, ip))) {
    return NextResponse.json({ ok: false, error: "verification" }, { status: 400 });
  }

  const fields = (body.fields && typeof body.fields === "object" ? body.fields : {}) as Record<string, unknown>;
  const result = validateLead(type, fields);
  if (!result.ok) {
    return NextResponse.json({ ok: false, error: "invalid", fields: result.errors }, { status: 400 });
  }

  const lead = buildLead(type, result.data, {
    intent: body.intent as string,
    locale: body.locale as string,
    page: body.page as string,
  });

  const [stored, notified] = await Promise.allSettled([storeLead(lead), notifyTeam(lead)]);
  const storedOk = stored.status === "fulfilled" && stored.value;
  const notifiedOk = notified.status === "fulfilled" && notified.value;
  if (stored.status === "rejected") console.error("[leads] storage failed", stored.reason);
  if (notified.status === "rejected") console.error("[leads] team alert failed", notified.reason);

  if (!storedOk && !notifiedOk) {
    // Nothing captured the lead: tell the visitor so they can retry or use WhatsApp.
    console.error("[leads] lead not captured", lead.id, lead.type);
    return NextResponse.json({ ok: false, error: "generic" }, { status: 500 });
  }

  let emailed = false;
  try {
    emailed = await sendThankYou(lead);
  } catch (err) {
    console.error("[leads] thank-you email failed", err);
  }

  return NextResponse.json({ ok: true, emailed });
}
