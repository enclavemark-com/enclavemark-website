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
  labels: { prev: string; next: string };
}) {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 260), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:gap-6 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        {screens.map((s) => (
          <li key={s.src} className="w-[200px] shrink-0 snap-start sm:w-[230px]">
            <figure>
              <PhoneFrame src={s.src} alt={s.caption} sizes="230px" />
              <figcaption className="mt-4 text-center text-sm font-medium text-muted">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="container-x mt-4 flex justify-end gap-2">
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
