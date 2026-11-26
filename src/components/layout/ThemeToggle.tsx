"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_COLOR, THEME_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/components/ui";

const readTheme = (): Theme => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark");

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = THEME_COLOR[theme];
}

/** Re-renders when the theme changes here or in another tab. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_KEY) applyTheme(e.newValue === "light" ? "light" : "dark");
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle({
  labels,
  showText = false,
  className,
}: {
  labels: { toLight: string; toDark: string };
  showText?: boolean;
  className?: string;
}) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "dark" as Theme);
  const label = theme === "light" ? labels.toDark : labels.toLight;
  const Icon = theme === "light" ? Moon : Sun;

  // Page metadata can be re-rendered on navigation, so keep the toolbar colour in step
  useEffect(() => applyTheme(readTheme()), [theme]);

  const toggle = () => {
    const next: Theme = readTheme() === "light" ? "dark" : "light";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage blocked: the choice lasts until the page is reloaded */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={cn(
        showText ? "chip" : "inline-flex size-10 items-center justify-center rounded-xl text-brand transition-colors hover:bg-surface-2",
        className,
      )}
    >
      <Icon className={cn("size-5", showText && "text-brand")} aria-hidden="true" />
      {showText ? <span>{label}</span> : null}
    </button>
  );
}
