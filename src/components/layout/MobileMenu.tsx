"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { cn } from "@/components/ui";
import { rememberLocale, useLocalizedPath } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export type NavItem = { href: string; label: string };

export function NavLink({ href, label, className }: NavItem & { className?: string }) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-xl px-3 py-2 text-[0.925rem] font-medium transition-colors hover:bg-surface-2 hover:text-fg",
        active ? "text-brand" : "text-fg/85",
        className,
      )}
    >
      {label}
    </Link>
  );
}

export function MobileMenu({
  groups,
  locale,
  labels,
  themeLabels,
  cta,
}: {
  groups: { title: string; items: NavItem[] }[];
  locale: Locale;
  labels: { menu: string; close: string; language: string };
  themeLabels: { toLight: string; toDark: string };
  cta: { demo: NavItem; pilot: NavItem };
}) {
  const pathname = usePathname();
  const toPath = useLocalizedPath();
  // The menu remembers which page it was opened on, so it closes by itself on navigation
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (value: boolean | ((v: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(open) : value;
    setOpenOn(next ? pathname : null);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.close : labels.menu}
        className="inline-flex size-11 items-center justify-center rounded-xl text-fg hover:bg-surface-2"
      >
        {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 lg:top-[4.5rem] overflow-y-auto border-t border-line bg-bg px-5 pb-10 pt-6"
        >
          <nav className="grid gap-8 sm:grid-cols-2">
            {groups.map((group) => (
              <div key={group.title}>
                <p className="eyebrow mb-2 text-subtle">{group.title}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className={cn(
                          "block rounded-xl py-3 text-lg font-medium",
                          pathname === item.href ? "text-brand" : "text-fg",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* On wider screens the toggle sits in the header */}
          <div className="mt-8 sm:hidden">
            <ThemeToggle labels={themeLabels} showText />
          </div>

          <div className="mt-8">
            <p className="eyebrow mb-3 text-subtle">{labels.language}</p>
            <div className="flex flex-wrap gap-2">
              {locales.map((l) => (
                <a
                  key={l}
                  href={toPath(l)}
                  lang={localeMeta[l].htmlLang}
                  onClick={() => rememberLocale(l)}
                  className={cn("chip", l === locale && "chip-active")}
                >
                  {localeMeta[l].label}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <Link href={cta.demo.href} onClick={() => setOpen(false)} className="btn btn-primary">
              {cta.demo.label}
            </Link>
            <Link href={cta.pilot.href} onClick={() => setOpen(false)} className="btn btn-secondary">
              {cta.pilot.label}
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
