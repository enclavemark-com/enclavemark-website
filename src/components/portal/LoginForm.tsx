"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

const MESSAGES: Record<string, string> = {
  wrong_password: "That password isn't right.",
  rate_limited: "Too many attempts. Wait a few minutes and try again.",
  no_password_set: "No portal password is set on the server yet.",
};

export function LoginForm() {
  const params = useSearchParams();
  const next = params.get("next");
  // Only ever go to a portal page after signing in
  const target = next && /^\/portal(\/|$|\?)/.test(next) ? next : "/portal";

  const [mode, setMode] = useState<"password" | "open" | "misconfigured" | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/portal/auth/login", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { mode: typeof mode }) => setMode(d.mode))
      .catch(() => setMode("password"));
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/portal/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (data.ok) {
        window.location.assign(target);
        return;
      }
      setError(MESSAGES[data.error ?? ""] ?? "Couldn't sign in. Try again.");
    } catch {
      setError("Couldn't reach the server. Check your connection.");
    } finally {
      setBusy(false);
    }
  }

  if (mode === "misconfigured") {
    return (
      <div className="card p-6">
        <h2 className="font-semibold">Set a portal password first</h2>
        <p className="mt-2 text-sm text-muted">
          In Vercel open <strong className="text-fg">Settings → Environment Variables</strong>, add{" "}
          <code className="rounded bg-bg px-1.5 py-0.5 text-brand">PORTAL_PASSWORD</code> with a password of your choice, then redeploy.
          Until then the portal stays locked.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card p-6">
      <label htmlFor="password" className="field-label">
        Password
      </label>
      <input
        id="password"
        type="password"
        className="input"
        autoComplete="current-password"
        autoFocus
        required={mode !== "open"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {mode === "open" ? <p className="mt-3 text-sm text-muted">No password is set locally, so any password works here.</p> : null}
      {error ? (
        <p role="alert" className="mt-3 rounded-lg bg-danger-deep px-3 py-2 text-sm text-danger">
          {error}
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary mt-5 w-full" disabled={busy || (mode !== "open" && !password)}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
