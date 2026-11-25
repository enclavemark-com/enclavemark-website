"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const BUILD_YEAR = "2026"; // shown in the prerendered HTML; the browser swaps in the current year

// The year is read only in the browser, so the static page never shows a stale year
// and prerendering stays deterministic (Cache Components disallows new Date() there).
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => String(new Date().getFullYear()),
    () => BUILD_YEAR,
  );
  return <span>{year}</span>;
}
