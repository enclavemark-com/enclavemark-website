"use client";

export const STATUSES = ["New", "Contacted", "In progress", "Won", "Lost"] as const;
export type Status = (typeof STATUSES)[number];
export const TAGS = ["Customer", "Partner", "Advertiser"] as const;
export const TAG_LABEL: Record<string, string> = { Customer: "Customers", Partner: "Partners", Advertiser: "Advertisers" };
export const TYPE_LABEL: Record<string, string> = {
  demo: "Demo",
  quote: "Quote",
  contact: "Contact",
  partner: "Partner",
  advertiser: "Advertiser",
};

export type Lead = {
  id: number;
  code: string;
  created_at: string;
  updated_at: string;
  type: string;
  tag: string;
  intent: string;
  locale: string;
  page: string;
  name: string;
  org: string;
  location: string;
  phone: string;
  email: string;
  status: Status;
  notes: string;
};
export type DetailRow = { label: string; value: string; kind: "text" | "phone" | "email" | "link" };
export type LeadDetail = Lead & { details: DetailRow[] };

const statusStyle: Record<Status, string> = {
  New: "bg-brand-deep text-brand",
  Contacted: "bg-violet-deep text-violet",
  "In progress": "bg-amber-deep text-amber",
  Won: "bg-success-deep text-success",
  Lost: "bg-surface-2 text-muted",
};
const typeStyle: Record<string, string> = {
  demo: "bg-brand-deep text-brand",
  quote: "bg-brand-deep text-brand",
  contact: "bg-surface-2 text-fg/80",
  partner: "bg-success-deep text-success",
  advertiser: "bg-amber-deep text-amber",
};

export function StatusPill({ status }: { status: Status }) {
  return <span className={`tag ${statusStyle[status] ?? statusStyle.New}`}>{status}</span>;
}
export function TypePill({ type }: { type: string }) {
  return <span className={`tag ${typeStyle[type] ?? typeStyle.contact}`}>{TYPE_LABEL[type] ?? type}</span>;
}

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
export function timeAgo(iso: string, now = Date.now()) {
  const diff = (new Date(iso).getTime() - now) / 1000;
  const abs = Math.abs(diff);
  if (abs < 60) return "just now";
  if (abs < 3600) return rtf.format(Math.round(diff / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(diff / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(diff / 86400), "day");
  return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export function fullDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

/** International digits for wa.me and tel: links (numbers are stored as +91XXXXXXXXXX). */
export const digits = (phone: string) => phone.replace(/\D/g, "");

export async function api<T>(url: string, init?: RequestInit): Promise<T | null> {
  const res = await fetch(url, init);
  if (res.status === 401) {
    // Full reload on purpose: signs out of the view and clears anything held in memory
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/portal/login");
    return null;
  }
  return (await res.json().catch(() => null)) as T | null;
}

export async function patchLead(id: number, patch: Partial<Pick<Lead, "status" | "notes">>): Promise<Lead | null> {
  const data = await api<{ ok?: boolean; item?: Lead }>(`/api/portal/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  return data?.ok && data.item ? data.item : null;
}
