/**
 * Portal login: one shared password (PORTAL_PASSWORD env var) for the developer team and a
 * signed session cookie. Uses Web Crypto so it works in the proxy and in route handlers.
 *
 * This is separate from the public website: visitors never see or need it.
 */
export const SESSION_COOKIE = "ep_session";
export const SESSION_DAYS = 14;

export type AuthMode = "password" | "open" | "misconfigured";

export function authMode(): AuthMode {
  if (process.env.PORTAL_PASSWORD) return "password";
  // Local development without a password stays open; a deployed portal must never be
  return process.env.NODE_ENV === "production" ? "misconfigured" : "open";
}

const encoder = new TextEncoder();

async function hmacHex(message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(`enclavemark-portal:${process.env.PORTAL_PASSWORD ?? ""}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Compares via HMAC so the check takes the same time whatever the input. */
export async function passwordMatches(input: string): Promise<boolean> {
  const expected = process.env.PORTAL_PASSWORD;
  if (!expected) return false;
  return safeEqual(await hmacHex(`pw:${input}`), await hmacHex(`pw:${expected}`));
}

/** Cookie value: "<expiry ms>.<signature>". Changing PORTAL_PASSWORD signs everyone out. */
export async function createSession(): Promise<string> {
  const expires = Date.now() + SESSION_DAYS * 86_400_000;
  return `${expires}.${await hmacHex(`session:${expires}`)}`;
}

export async function verifySession(value: string | undefined): Promise<boolean> {
  const mode = authMode();
  if (mode === "open") return true;
  if (mode === "misconfigured" || !value) return false;
  const [expires, sig] = value.split(".");
  if (!expires || !sig || Number(expires) < Date.now()) return false;
  return safeEqual(sig, await hmacHex(`session:${expires}`));
}

function readCookie(req: Request, name: string) {
  const header = req.headers.get("cookie") ?? "";
  for (const part of header.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return decodeURIComponent(v.join("="));
  }
  return undefined;
}

/** For API routes. Every portal API checks this itself (the proxy does not cover /api). */
export async function isAuthenticated(req: Request) {
  return verifySession(readCookie(req, SESSION_COOKIE));
}
