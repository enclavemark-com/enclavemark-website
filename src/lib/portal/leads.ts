import "server-only";
import { db } from "@/lib/db";
import en from "@/i18n/dictionaries/en";
import { LEAD_FIELDS, type LeadType, type LeadValues } from "@/lib/leads/spec";

export const STATUSES = ["New", "Contacted", "In progress", "Won", "Lost"] as const;
export type LeadStatus = (typeof STATUSES)[number];
export const TAGS = ["Customer", "Partner", "Advertiser"] as const;

export type LeadSummary = {
  id: number;
  code: string;
  created_at: string;
  updated_at: string;
  type: LeadType;
  tag: (typeof TAGS)[number];
  intent: string;
  locale: string;
  page: string;
  name: string;
  org: string;
  location: string;
  phone: string;
  email: string;
  status: LeadStatus;
  notes: string;
};

export type DetailRow = { label: string; value: string; kind: "text" | "phone" | "email" | "link" };
export type LeadDetail = LeadSummary & { details: DetailRow[] };

// LD-0001 … LD-9999, then LD-10000 (lpad alone would truncate 5-digit ids)
const CODE = `'LD-' || case when id < 10000 then lpad(id::text, 4, '0') else id::text end`;
const COLUMNS = `id, ${CODE} as code, created_at, updated_at, type, tag, intent, locale, page, name, org, location,
  phone, email, status, notes`;

const str = (v: unknown) => (typeof v === "string" ? v : "");

/** Saves one validated submission from a website form. */
export async function insertLead(input: {
  type: LeadType;
  tag: string;
  intent: string;
  locale: string;
  page: string;
  fields: LeadValues;
}): Promise<{ id: number; code: string }> {
  const f = input.fields;
  const query = await db();
  const [row] = await query<{ id: number; code: string }>(
    `insert into leads (type, tag, intent, locale, page, name, org, location, phone, email, data)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     returning id, ${CODE} as code`,
    [
      input.type,
      input.tag,
      input.intent,
      input.locale,
      input.page,
      str(f.name) || str(f.contactPerson),
      str(f.societyName) || str(f.businessName) || str(f.brand),
      str(f.city) || str(f.areas) || str(f.target),
      str(f.phone),
      str(f.email),
      JSON.stringify(f),
    ],
  );
  return row;
}

export type ListFilter = { tag?: string; status?: string; q?: string; sort?: "newest" | "oldest" };

/** Reads ?tag=&status=&q=&sort= from a request URL. */
export function filterFrom(url: URL): ListFilter {
  const p = url.searchParams;
  return {
    tag: p.get("tag") || undefined,
    status: p.get("status") || undefined,
    q: p.get("q") || undefined,
    sort: p.get("sort") === "oldest" ? "oldest" : undefined,
  };
}

function whereClause(filter: ListFilter) {
  const conditions: string[] = [];
  const params: unknown[] = [];
  const add = (sql: string, value: unknown) => {
    params.push(value);
    conditions.push(sql.replaceAll("$?", `$${params.length}`));
  };
  if (filter.tag && (TAGS as readonly string[]).includes(filter.tag)) add("tag = $?", filter.tag);
  if (filter.status && (STATUSES as readonly string[]).includes(filter.status)) add("status = $?", filter.status);
  if (filter.q?.trim()) {
    const like = `%${filter.q.trim().slice(0, 100).replace(/[\\%_]/g, "\\$&")}%`;
    add(
      `(name ilike $? or org ilike $? or location ilike $? or phone ilike $? or email ilike $? or notes ilike $?
        or data::text ilike $? or (${CODE}) ilike $?)`,
      like,
    );
  }
  return { where: conditions.length ? `where ${conditions.join(" and ")}` : "", params };
}

export async function listLeads(filter: ListFilter, limit = 500): Promise<LeadSummary[]> {
  const query = await db();
  const { where, params } = whereClause(filter);
  const order = filter.sort === "oldest" ? "created_at asc, id asc" : "created_at desc, id desc";
  const max = Math.min(Math.max(Math.trunc(limit), 1), 2000);
  return query<LeadSummary>(`select ${COLUMNS} from leads ${where} order by ${order} limit ${max}`, params);
}

/** Counts for the tabs (ignoring the tab filter) and the status chips (ignoring the status filter). */
export async function leadCounts(filter: ListFilter) {
  const query = await db();
  const group = async (column: "tag" | "status", ignore: keyof ListFilter) => {
    const { where, params } = whereClause({ ...filter, [ignore]: undefined });
    return query<{ k: string; n: string | number }>(`select ${column} as k, count(*) as n from leads ${where} group by ${column}`, params);
  };
  const [byTag, byStatus] = await Promise.all([group("tag", "tag"), group("status", "status")]);
  const tags: Record<string, number> = { all: 0 };
  const statuses: Record<string, number> = { all: 0 };
  for (const t of TAGS) tags[t] = 0;
  for (const s of STATUSES) statuses[s] = 0;
  for (const r of byTag) {
    tags[r.k] = Number(r.n);
    tags.all += Number(r.n);
  }
  for (const r of byStatus) {
    statuses[r.k] = Number(r.n);
    statuses.all += Number(r.n);
  }
  return { tags, statuses };
}

export async function latestLeadId(): Promise<number> {
  const query = await db();
  const [row] = await query<{ max: number | null }>("select max(id) as max from leads");
  return Number(row?.max ?? 0);
}

export async function updateLead(id: number, patch: { status?: LeadStatus; notes?: string }): Promise<LeadSummary | null> {
  const sets: string[] = [];
  const params: unknown[] = [];
  if (patch.status) {
    params.push(patch.status);
    sets.push(`status = $${params.length}`);
  }
  if (typeof patch.notes === "string") {
    params.push(patch.notes);
    sets.push(`notes = $${params.length}`);
  }
  if (!sets.length) return null;
  params.push(id);
  const query = await db();
  const [row] = await query<LeadSummary>(
    `update leads set ${sets.join(", ")}, updated_at = now() where id = $${params.length} returning ${COLUMNS}`,
    params,
  );
  return row ?? null;
}

export async function deleteLead(id: number): Promise<boolean> {
  const query = await db();
  return (await query("delete from leads where id = $1 returning id", [id])).length > 0;
}

/* ---------------- Detail view: readable labels for every submitted field ---------------- */

const LABELS: Record<string, string> = {
  name: "Name",
  role: "Role",
  societyName: "Society",
  city: "City",
  flats: "Number of flats",
  phone: "Phone",
  email: "Email",
  language: "Preferred language",
  message: "Message",
  businessName: "Business name",
  category: "Service category",
  otherService: "Other service",
  areas: "City and societies served",
  experience: "Experience",
  whatsapp: "WhatsApp",
  website: "Website / Instagram",
  portfolio: "Photo / portfolio",
  consent: "Agreed to be contacted",
  brand: "Brand",
  contactPerson: "Contact person",
  designation: "Designation",
  industry: "Industry",
  target: "City / target societies",
  adType: "Ad type",
  budget: "Budget",
  mediaKit: "Wants the media kit",
};

const LOOKUPS: Record<string, Record<string, string>> = {
  role: en.forms.roles,
  language: en.forms.languages,
  category: { ...en.serviceCategories, other: en.forms.otherCategory },
  experience: en.forms.experience,
  industry: en.forms.industries,
  adType: en.forms.adTypes,
  budget: en.forms.budgets,
};

export function describeLead(type: LeadType, data: LeadValues): DetailRow[] {
  const rows: DetailRow[] = [];
  for (const spec of LEAD_FIELDS[type]) {
    const raw = data[spec.name];
    if (raw === "" || raw === false || raw === undefined) continue;
    const value = raw === true ? "Yes" : (LOOKUPS[spec.name]?.[String(raw)] ?? String(raw));
    const kind: DetailRow["kind"] =
      spec.kind === "phone" ? "phone" : spec.kind === "email" ? "email" : /^https?:\/\//i.test(value) ? "link" : "text";
    rows.push({ label: LABELS[spec.name] ?? spec.name, value, kind });
  }
  return rows;
}

export async function getLead(id: number): Promise<LeadDetail | null> {
  const query = await db();
  const [row] = await query<LeadSummary & { data: LeadValues }>(`select ${COLUMNS}, data from leads where id = $1`, [id]);
  if (!row) return null;
  const { data, ...summary } = row;
  return { ...summary, details: describeLead(summary.type, data ?? {}) };
}
