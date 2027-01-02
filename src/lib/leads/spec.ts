/**
 * Lead form definitions shared by the browser (instant feedback) and the API route
 * (authoritative validation). Field names here are the column names in the lead sheet.
 */

export const LEAD_TYPES = ["demo", "quote", "contact", "partner", "advertiser"] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

/** Partner and advertiser leads are stored separately from customer leads, as the brief requires. */
export type LeadTag = "Customer" | "Partner" | "Advertiser";
export function leadTag(type: LeadType): LeadTag {
  return type === "partner" ? "Partner" : type === "advertiser" ? "Advertiser" : "Customer";
}

export const ROLES = ["president", "secretary", "treasurer", "resident", "other"] as const;
export const LANGUAGES = ["en", "hi", "as", "bn", "gu"] as const;
export const SERVICE_CATEGORIES = [
  "tutors",
  "bakers",
  "tiffin",
  "plumbers",
  "electricians",
  "carpenters",
  "cleaning",
  "appliance",
  "beauty",
  "fitness",
  "petcare",
  "decor",
  "other",
] as const;
export const EXPERIENCE = ["lt1", "1to3", "3to5", "5to10", "gt10"] as const;
export const INDUSTRIES = ["retail", "food", "home", "education", "health", "finance", "auto", "local", "other"] as const;
export const AD_TYPES = ["listing", "banner", "notice", "society", "city", "unsure"] as const;
export const BUDGETS = ["lt25k", "25kto1l", "1lto5l", "gt5l", "na"] as const;

type Kind = "text" | "email" | "phone" | "number" | "select" | "textarea" | "checkbox";
export type FieldSpec = {
  name: string;
  kind: Kind;
  required?: boolean;
  options?: readonly string[];
  max?: number;
  /** Required only when another field has a given value */
  requiredWhen?: { field: string; equals: string };
};

const customer = (flatsRequired: boolean): FieldSpec[] => [
  { name: "name", kind: "text", required: true, max: 100 },
  { name: "role", kind: "select", required: true, options: ROLES },
  { name: "societyName", kind: "text", required: true, max: 150 },
  { name: "city", kind: "text", required: true, max: 80 },
  { name: "flats", kind: "number", required: flatsRequired },
  { name: "phone", kind: "phone", required: true },
  { name: "email", kind: "email", required: true },
  { name: "language", kind: "select", required: true, options: LANGUAGES },
  { name: "message", kind: "textarea", max: 2000 },
];

export const LEAD_FIELDS: Record<LeadType, FieldSpec[]> = {
  demo: customer(false),
  quote: customer(true),
  contact: customer(false),
  partner: [
    { name: "name", kind: "text", required: true, max: 100 },
    { name: "businessName", kind: "text", max: 150 },
    { name: "category", kind: "select", required: true, options: SERVICE_CATEGORIES },
    { name: "otherService", kind: "text", max: 100, requiredWhen: { field: "category", equals: "other" } },
    { name: "areas", kind: "text", required: true, max: 300 },
    { name: "experience", kind: "select", required: true, options: EXPERIENCE },
    { name: "phone", kind: "phone", required: true },
    { name: "whatsapp", kind: "phone" },
    { name: "email", kind: "email", required: true },
    { name: "website", kind: "text", max: 200 },
    { name: "portfolio", kind: "text", max: 300 },
    { name: "message", kind: "textarea", max: 2000 },
    { name: "consent", kind: "checkbox", required: true },
  ],
  advertiser: [
    { name: "brand", kind: "text", required: true, max: 150 },
    { name: "contactPerson", kind: "text", required: true, max: 100 },
    { name: "designation", kind: "text", max: 100 },
    { name: "phone", kind: "phone", required: true },
    { name: "email", kind: "email", required: true },
    { name: "industry", kind: "select", required: true, options: INDUSTRIES },
    { name: "target", kind: "text", required: true, max: 300 },
    { name: "adType", kind: "select", required: true, options: AD_TYPES },
    { name: "budget", kind: "select", options: BUDGETS },
    { name: "message", kind: "textarea", max: 2000 },
    { name: "mediaKit", kind: "checkbox" },
  ],
};

export type FieldError = "required" | "email" | "phone" | "consent" | "invalid";
export type LeadValues = Record<string, string | boolean>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Accepts 98765 43210, +91 98765-43210, 09876543210 etc. Returns +91XXXXXXXXXX or null. */
export function normalizeIndianMobile(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

export function validateLead(
  type: LeadType,
  raw: Record<string, unknown>,
): { ok: true; data: LeadValues } | { ok: false; errors: Record<string, FieldError> } {
  const errors: Record<string, FieldError> = {};
  const data: LeadValues = {};

  for (const field of LEAD_FIELDS[type]) {
    const value = raw[field.name];

    if (field.kind === "checkbox") {
      const checked = value === true || value === "on" || value === "true";
      if (field.required && !checked) errors[field.name] = "consent";
      data[field.name] = checked;
      continue;
    }

    const text = typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
    const required =
      field.required || (field.requiredWhen && String(raw[field.requiredWhen.field] ?? "") === field.requiredWhen.equals);

    if (!text) {
      if (required) errors[field.name] = "required";
      data[field.name] = "";
      continue;
    }
    if (field.max && text.length > field.max) {
      errors[field.name] = "invalid";
      continue;
    }

    switch (field.kind) {
      case "email":
        if (!EMAIL_RE.test(text)) errors[field.name] = "email";
        else data[field.name] = text.toLowerCase();
        break;
      case "phone": {
        const phone = normalizeIndianMobile(text);
        if (!phone) errors[field.name] = "phone";
        else data[field.name] = phone;
        break;
      }
      case "number": {
        const n = Number(text.replace(/[,\s]/g, ""));
        if (!Number.isInteger(n) || n < 1 || n > 100000) errors[field.name] = "invalid";
        else data[field.name] = String(n);
        break;
      }
      case "select":
        if (!field.options?.includes(text)) errors[field.name] = required ? "required" : "invalid";
        else data[field.name] = text;
        break;
      default:
        data[field.name] = text;
    }
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
