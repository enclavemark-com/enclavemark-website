"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { getConsent, setConsent } from "@/lib/analytics";

export function CookieConsent({
  text,
  accept,
  decline,
  policy,
  policyHref,
}: {
  text: string;
  accept: string;
  decline: string;
  policy: string;
  policyHref: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Read after mount: consent lives in localStorage, which the server cannot see
    const id = window.setTimeout(() => setVisible(getConsent() === null), 600);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      // Kept short on phones, so it stays clear of the main buttons on the home page
      className="fixed inset-x-2 bottom-2 z-50 rounded-2xl border border-line bg-surface/95 p-3 shadow-2xl shadow-shadow backdrop-blur sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-w-md sm:p-4"
    >
      <div className="flex gap-3">
        <Cookie className="mt-0.5 hidden size-5 shrink-0 text-brand sm:block" aria-hidden="true" />
        <p className="text-xs text-muted sm:text-sm">
          {text}{" "}
          <Link href={policyHref} className="text-brand underline underline-offset-2">
            {policy}
          </Link>
        </p>
      </div>
      <div className="mt-2 flex gap-2 sm:mt-3 sm:pl-8">
        <button type="button" onClick={() => choose("granted")} className="btn btn-primary btn-sm">
          {accept}
        </button>
        <button type="button" onClick={() => choose("denied")} className="btn btn-outline btn-sm">
          {decline}
        </button>
      </div>
    </div>
  );
}
