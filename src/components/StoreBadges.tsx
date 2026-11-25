"use client";

import { trackStoreBadge } from "@/lib/analytics";
import { AppleIcon, GooglePlayIcon } from "@/components/icons";

type Labels = { playTop: string; playName: string; appleTop: string; appleName: string };

/**
 * Play Store / App Store badges. Each badge is hidden until its store URL is configured
 * (NEXT_PUBLIC_PLAY_STORE_URL / NEXT_PUBLIC_APP_STORE_URL), as required by the brief.
 * Swap in the official badge artwork from Google and Apple before launch if preferred.
 */
export function StoreBadges({
  playUrl,
  appleUrl,
  labels,
  location,
  fallback,
}: {
  playUrl: string;
  appleUrl: string;
  labels: Labels;
  location: string;
  fallback?: React.ReactNode;
}) {
  if (!playUrl && !appleUrl) return fallback ? <>{fallback}</> : null;

  const badge =
    "inline-flex h-14 min-w-[11rem] items-center gap-3 rounded-2xl border border-white/15 bg-black px-4 text-white transition-colors hover:border-white/40";

  return (
    <div className="flex flex-wrap gap-3">
      {playUrl ? (
        <a
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={badge}
          onClick={() => trackStoreBadge("google_play", location)}
        >
          <GooglePlayIcon className="size-7" />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[10px] font-medium uppercase tracking-wide">{labels.playTop}</span>
            <span className="text-lg font-semibold">{labels.playName}</span>
          </span>
        </a>
      ) : null}
      {appleUrl ? (
        <a
          href={appleUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={badge}
          onClick={() => trackStoreBadge("app_store", location)}
        >
          <AppleIcon className="size-7" />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[11px] font-medium">{labels.appleTop}</span>
            <span className="text-lg font-semibold">{labels.appleName}</span>
          </span>
        </a>
      ) : null}
    </div>
  );
}
