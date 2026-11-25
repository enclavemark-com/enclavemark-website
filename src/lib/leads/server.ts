import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { site } from "@/lib/site";
import { leadTag, type LeadTag, type LeadType, type LeadValues } from "./spec";

export type Lead = {
  id: string;
  createdAt: string;
  type: LeadType;
  tag: LeadTag;
  intent: string;
  locale: string;
  page: string;
  fields: LeadValues;
};

export function buildLead(type: LeadType, fields: LeadValues, meta: { intent?: string; locale?: string; page?: string }): Lead {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    type,
    tag: leadTag(type),
    intent: String(meta.intent ?? "").slice(0, 40),
    locale: String(meta.locale ?? "").slice(0, 5),
    page: String(meta.page ?? "").slice(0, 200),
    fields,
  };
}

/* ------------------------------------------------------------------ */
/* Rate limiting                                                       */
/* ------------------------------------------------------------------ */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

/**
 * Basic per-IP limit: 5 submissions per 10 minutes. In-memory, so on serverless hosting each
 * instance counts separately; pair it with Turnstile (or a shared store) for stronger limits.
 */
export function rateLimit(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Cloudflare Turnstile (optional)                                     */
/* ------------------------------------------------------------------ */

export async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured: honeypot + rate limit only
  if (typeof token !== "string" || !token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* Storage                                                             */
/* ------------------------------------------------------------------ */

/**
 * Saves the lead where the team can see it.
 *  1. LEADS_WEBHOOK_URL: a Google Apps Script web app that appends a row to the tab for this
 *     lead's tag (Customer / Partner / Advertiser). See docs/google-sheets-setup.md.
 *  2. Otherwise, when the filesystem is writable (local dev / self-hosting), one JSON line per
 *     lead in .data/leads/<tag>.jsonl.
 */
export async function storeLead(lead: Lead): Promise<boolean> {
  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: process.env.LEADS_WEBHOOK_SECRET ?? "", sheet: lead.tag, lead: flatten(lead) }),
      redirect: "follow",
    });
    if (!res.ok) throw new Error(`Lead webhook responded ${res.status}`);
    return true;
  }

  if (process.env.VERCEL || process.env.LEADS_DISABLE_FILE === "1") return false;
  const dir = path.join(process.cwd(), ".data", "leads");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, `${lead.tag.toLowerCase()}.jsonl`), JSON.stringify(flatten(lead)) + "\n", "utf8");
  return true;
}

function flatten(lead: Lead) {
  const { fields, ...meta } = lead;
  return { ...meta, ...fields };
}

/* ------------------------------------------------------------------ */
/* Email (Resend REST API, no SDK needed)                              */
/* ------------------------------------------------------------------ */

const LABELS: Record<LeadType, string> = {
  demo: "Book a demo",
  quote: "Request a quote",
  contact: "Contact",
  partner: "Partner application",
  advertiser: "Advertiser enquiry",
};

async function sendEmail(message: { to: string; subject: string; html: string; replyTo?: string }): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[leads] email not sent (RESEND_API_KEY missing): "${message.subject}" -> ${message.to}`);
    }
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.LEADS_FROM_EMAIL || "Enclavemark <onboarding@resend.dev>",
      to: [message.to],
      subject: message.subject,
      html: message.html,
      ...(message.replyTo ? { reply_to: message.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Email API responded ${res.status}: ${await res.text()}`);
  return true;
}

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Instant alert to the team inbox (enclavemark@gmail.com by default). */
export async function notifyTeam(lead: Lead): Promise<boolean> {
  const f = lead.fields;
  const who = String(f.societyName || f.businessName || f.brand || f.name || f.contactPerson || "");
  const subject = `[${lead.tag}] ${LABELS[lead.type]}${lead.intent ? ` (${lead.intent})` : ""}: ${who}${f.city ? `, ${f.city}` : ""}`;
  const all: Record<string, string | boolean> = {
    ...f,
    "lead type": lead.type,
    tag: lead.tag,
    intent: lead.intent,
    page: lead.page,
    "site language": lead.locale,
    received: lead.createdAt,
    id: lead.id,
  };
  const rows = Object.entries(all)
    .filter(([, v]) => v !== "" && v !== false)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#555;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 12px">${esc(v === true ? "yes" : v)}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px"><h2 style="margin:0 0 12px">${esc(LABELS[lead.type])}</h2><table style="border-collapse:collapse">${rows}</table></div>`;
  return sendEmail({
    to: process.env.LEADS_NOTIFY_EMAIL || "enclavemark@gmail.com",
    subject,
    html,
    replyTo: typeof f.email === "string" ? f.email : undefined,
  });
}

/** Automatic thank-you reply to the person who submitted the form. */
export async function sendThankYou(lead: Lead): Promise<boolean> {
  const email = lead.fields.email;
  if (typeof email !== "string" || !email) return false;
  const name = String(lead.fields.name || lead.fields.contactPerson || "there");

  const body: Record<LeadType, string> = {
    demo: "Thank you for booking a free demo of Enclavemark. Our team will call you shortly to fix a time that suits your committee.",
    quote: "Thank you for your interest in Enclavemark. We will prepare a tailored per-flat quote and plan your free pilot month with you.",
    contact: "Thank you for contacting Enclavemark. We have received your message and will reply soon.",
    partner: "Thank you for applying to list your service on Enclavemark. Our team will contact you to complete verification.",
    advertiser: "Thank you for your interest in advertising with Enclavemark. Our team will get in touch with formats and packages.",
  };
  const kit =
    lead.type === "advertiser" && lead.fields.mediaKit
      ? `<p><a href="${site.url}${site.mediaKitPath}" style="color:#1f6fb2">Download the Enclavemark media kit (PDF)</a></p>`
      : "";

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:#0b1a2b;max-width:560px">
<p>Hi ${esc(name)},</p>
<p>${body[lead.type]}</p>${kit}
<p>We usually reply within one working day. For anything urgent, just reply to this email.</p>
<p>Warm regards,<br/>Team Enclavemark<br/><span style="color:#5b6b7f">${esc(site.tagline)} · ${esc(site.url.replace(/^https?:\/\//, ""))}</span></p>
</div>`;

  return sendEmail({ to: email, subject: "Thank you for contacting Enclavemark", html, replyTo: site.email });
}
