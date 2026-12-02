import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/portal/auth";
import { filterFrom, latestLeadId, leadCounts, listLeads } from "@/lib/portal/leads";
import { serverError, unauthorized } from "@/lib/portal/http";

/** List for the portal (summary fields only) + counts for the tabs and chips + newest id for "new" alerts. */
export async function GET(req: Request) {
  if (!(await isAuthenticated(req))) return unauthorized();
  try {
    const filter = filterFrom(new URL(req.url));
    const [items, counts, latest] = await Promise.all([listLeads(filter), leadCounts(filter), latestLeadId()]);
    return NextResponse.json({ ok: true, items, counts, latestId: latest }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return serverError(err);
  }
}
