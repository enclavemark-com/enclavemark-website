"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PhoneFrame } from "@/components/ui";

/** Horizontally scrolling carousel of real app screens (scroll-snap, swipeable on phones). */
export function ScreenCarousel({
  screens,
  labels,
}: {
  screens: { src: string; caption: string }[];
  labels: { group: string; prev: string; next: string };
}) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    // One full "page" of phones at a time
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (el.clientWidth + gap), behavior: "smooth" });
  };

  return (
    // Centred container: only whole phones are shown, with equal space on both sides
    <div className="container-x">
      <ul
        ref={track}
        // Focusable, so the arrow keys scroll it
        tabIndex={0}
        aria-label={labels.group}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-6"
      >
        {screens.map((s) => (
          // 2 phones per view on mobiles, 3 on tablets, 4 on laptops, 5 on wide screens
          <li
            key={s.src}
            className="w-[calc((100%-1rem)/2)] shrink-0 snap-start sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)] xl:w-[calc((100%-6rem)/5)]"
          >
            <figure>
              <PhoneFrame src={s.src} alt={s.caption} className="shadow-none!" sizes="(min-width: 1280px) 230px, (min-width: 1024px) 270px, (min-width: 640px) 30vw, 45vw" />
              <figcaption className="mt-4 text-center text-sm font-medium text-muted">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={labels.prev}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line-2 text-fg hover:border-brand hover:text-brand"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={labels.next}
          className="inline-flex size-11 items-center justify-center rounded-full border border-line-2 text-fg hover:border-brand hover:text-brand"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
