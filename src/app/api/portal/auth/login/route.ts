import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_DAYS, authMode, createSession, passwordMatches } from "@/lib/portal/auth";
import { clientIp, limit } from "@/lib/portal/http";

/** Lets the login page explain a missing PORTAL_PASSWORD before anyone types. */
export function GET() {
  return NextResponse.json({ mode: authMode() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (authMode() === "misconfigured") {
    return NextResponse.json({ ok: false, error: "no_password_set" }, { status: 503 });
  }
  // 8 attempts per 10 minutes per address slows down password guessing
  if (!limit(`portal-login:${clientIp(req)}`, 8, 10 * 60_000)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let password = "";
  try {
    password = String(((await req.json()) as { password?: unknown }).password ?? "");
  } catch {
    /* empty body: treated as a wrong password */
  }
  if (authMode() === "password" && !(await passwordMatches(password))) {
    return NextResponse.json({ ok: false, error: "wrong_password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
  return res;
}
