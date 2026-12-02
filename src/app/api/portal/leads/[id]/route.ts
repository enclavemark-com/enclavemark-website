import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/portal/auth";
import { STATUSES, deleteLead, getLead, updateLead, type LeadStatus } from "@/lib/portal/leads";
import { notFound, parseId, serverError, unauthorized } from "@/lib/portal/http";

const NO_STORE = { "Cache-Control": "no-store" };

/** Full details of one request, with readable labels for every field. */
export async function GET(req: Request, ctx: RouteContext<"/api/portal/leads/[id]">) {
  if (!(await isAuthenticated(req))) return unauthorized();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();
  try {
    const lead = await getLead(id);
    return lead ? NextResponse.json({ ok: true, lead }, { headers: NO_STORE }) : notFound();
  } catch (err) {
    return serverError(err);
  }
}

/** Change the status or the team's notes. */
export async function PATCH(req: Request, ctx: RouteContext<"/api/portal/leads/[id]">) {
  if (!(await isAuthenticated(req))) return unauthorized();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  const patch: { status?: LeadStatus; notes?: string } = {};
  if (body.status !== undefined) {
    if (!(STATUSES as readonly unknown[]).includes(body.status)) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
    patch.status = body.status as LeadStatus;
  }
  if (body.notes !== undefined) {
    if (typeof body.notes !== "string") return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
    patch.notes = body.notes.slice(0, 5000);
  }

  try {
    const item = await updateLead(id, patch);
    return item ? NextResponse.json({ ok: true, item }) : notFound();
  } catch (err) {
    return serverError(err);
  }
}

export async function DELETE(req: Request, ctx: RouteContext<"/api/portal/leads/[id]">) {
  if (!(await isAuthenticated(req))) return unauthorized();
  const id = parseId((await ctx.params).id);
  if (!id) return notFound();
  try {
    return (await deleteLead(id)) ? NextResponse.json({ ok: true }) : notFound();
  } catch (err) {
    return serverError(err);
  }
}
