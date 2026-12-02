import "server-only";
import { NextResponse } from "next/server";
import { DbNotConfiguredError } from "@/lib/db";

const windows = new Map<string, number[]>();

/**
 * Sliding-window rate limit kept in memory. On Vercel each server instance counts on its own,
 * so this slows down password guessing rather than being an exact quota.
 */
export function limit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (windows.get(key) ?? []).filter((t) => now - t < windowMs);
  const allowed = recent.length < max;
  if (allowed) recent.push(now);
  windows.set(key, recent);
  if (windows.size > 10_000) {
    for (const [k, times] of windows) if (times.every((t) => now - t >= windowMs)) windows.delete(k);
  }
  return allowed;
}

export function clientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}

export const unauthorized = () => NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
export const notFound = () => NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });

/** A missing database becomes a clear 503 the portal can explain. */
export function serverError(err: unknown) {
  if (err instanceof DbNotConfiguredError) {
    return NextResponse.json({ ok: false, error: "db_not_configured" }, { status: 503 });
  }
  console.error(err);
  return NextResponse.json({ ok: false, error: "failed" }, { status: 500 });
}

export function parseId(raw: string) {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 && id < 2_147_483_647 ? id : null;
}
