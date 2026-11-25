"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Languages } from "lucide-react";
import { LOCALE_COOKIE, localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/components/ui";

/** Swap the locale segment of the current path, keeping the rest of the URL. */
export function useLocalizedPath() {
  const pathname = usePathname() || "/";
  return (target: Locale) => {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/") || `/${target}`;
  };
}

export function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const toPath = useLocalizedPath();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${label}: ${localeMeta[locale].label}`}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-xl px-2.5 text-sm font-medium text-fg/90 transition-colors hover:bg-surface-2"
      >
        <Languages className="size-4.5 text-brand" aria-hidden="true" />
        <span>{localeMeta[locale].label}</span>
        <ChevronDown className={cn("size-4 text-muted transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      {open ? (
        <ul className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-2xl shadow-black/50">
          {locales.map((l) => (
            <li key={l}>
              {/* Plain <a>: switching language changes the root layout, so a full load is expected */}
              <a
                href={toPath(l)}
                hrefLang={localeMeta[l].htmlLang}
                lang={localeMeta[l].htmlLang}
                onClick={() => rememberLocale(l)}
                aria-current={l === locale ? "true" : undefined}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-fg hover:bg-surface-2"
              >
                <span>
                  {localeMeta[l].label}
                  {l !== "en" ? <span className="ml-2 text-xs text-muted">{localeMeta[l].english}</span> : null}
                </span>
                {l === locale ? <Check className="size-4 text-brand" aria-hidden="true" /> : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
