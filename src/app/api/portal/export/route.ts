import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/portal/auth";
import { filterFrom, getLead, listLeads } from "@/lib/portal/leads";
import { serverError, unauthorized } from "@/lib/portal/http";

const TYPE_LABEL: Record<string, string> = { demo: "Demo", quote: "Quote", contact: "Contact", partner: "Partner", advertiser: "Advertiser" };

/** Excel-friendly CSV of the current filter (UTF-8 with BOM so Hindi/Bengali text opens correctly). */
export async function GET(req: Request) {
  if (!(await isAuthenticated(req))) return unauthorized();
  try {
    const summaries = await listLeads(filterFrom(new URL(req.url)), 2000);
    const leads = await Promise.all(summaries.map((s) => getLead(s.id)));

    const cell = (value: unknown) => {
      let s = value == null ? "" : String(value);
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // keep Excel from running text as a formula
      return `"${s.replace(/"/g, '""')}"`;
    };
    // Phone numbers are validated as +digits, so they can safely be written as an Excel text value
    // (a plain +91… would be read as a number, and an apostrophe prefix would show up on screen)
    const phone = (v: string) => (/^\+\d{6,15}$/.test(v) ? `="${v}"` : cell(v));
    const ist = (v: string) =>
      new Date(v).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });

    const header = ["ID", "Received (IST)", "Type", "Status", "Name", "Organisation", "Location", "Phone", "Email", "All details", "Team notes", "Page"];
    const lines = leads.flatMap((l) =>
      l
        ? [
            [
              l.code,
              ist(l.created_at),
              TYPE_LABEL[l.type] ?? l.type,
              l.status,
              l.name,
              l.org,
              l.location,
              l.phone,
              l.email,
              l.details.map((d) => `${d.label}: ${d.value}`).join(" | "),
              l.notes,
              l.page,
            ]
              .map((v, i) => (i === 7 ? phone(String(v)) : cell(v)))
              .join(","),
          ]
        : [],
    );

    const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
    return new NextResponse(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="enclavemark-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return serverError(err);
  }
}
