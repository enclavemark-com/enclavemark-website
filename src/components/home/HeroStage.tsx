"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Banknote, CalendarCheck, Pause, Play, UserCheck, Wrench } from "lucide-react";
import { IconWell, PhoneFrame, cn } from "@/components/ui";
import { moduleVisuals } from "@/components/visuals";

export type HeroScene = {
  /** Module id: gate, finance, operations or experience */
  id: string;
  name: string;
  alert: string;
  alt: string;
};

// Screens with the most to look at, one per module
const heroScreens: Record<string, string> = {
  gate: "/screens/home.webp",
  finance: "/screens/expenses.webp",
  operations: "/screens/amenity.webp",
  experience: "/screens/services.webp",
};

const alertIcons: Record<string, typeof UserCheck> = { gate: UserCheck, finance: Banknote, operations: CalendarCheck, experience: Wrench };

/**
 * The animated side of the hero: a floating phone that walks through the four modules,
 * with a live-style notification for each. The progress bar's CSS animation drives the
 * slideshow, so pausing is just pausing the animation (and reduced motion stops it).
 */
export function HeroStage({ scenes, labels }: { scenes: HeroScene[]; labels: { group: string; pause: string; play: string } }) {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const tilt = useRef<HTMLDivElement>(null);
  const paused = stopped || hovering || focused;
  const scene = scenes[active];
  const AlertIcon = alertIcons[scene.id];

  // The phone leans gently towards the mouse
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = tilt.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--ry", `${(x * 14).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
  };
  const resetTilt = () => {
    tilt.current?.style.setProperty("--ry", "0deg");
    tilt.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className="hero-enter relative mx-auto w-full max-w-[34rem]"
      style={{ "--delay": "250ms" } as CSSProperties}
      // Resting the mouse anywhere on the phone or its controls holds the current screen
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
    >
      <div className="relative flex justify-center py-6 lg:py-3" onPointerMove={onPointerMove} onPointerLeave={resetTilt}>
        {/* Orbit rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
          <div className="hero-pulse absolute left-1/2 top-1/2 size-[20rem] rounded-full bg-brand/25 blur-3xl" />
          <div className="hero-spin size-[24rem] rounded-full border border-dashed border-brand/30 sm:size-[30rem]">
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-brand shadow-[0_0_18px_4px_rgba(139,189,229,0.55)]" />
            <span className="absolute bottom-[14%] left-[14%] size-2 rounded-full bg-success" />
          </div>
          <div className="hero-spin-reverse absolute left-1/2 top-1/2 size-[19rem] rounded-full border border-line-2/60 sm:size-[23rem]">
            <span className="absolute -right-1 top-1/2 size-2.5 rounded-full bg-violet" />
            <span className="absolute left-[12%] top-[16%] size-2 rounded-full bg-amber" />
          </div>
        </div>

        <div className="hero-float w-[240px] sm:w-[270px] lg:w-[clamp(210px,30vh,290px)]">
          <div ref={tilt} className="hero-tilt">
            <PhoneFrame>
              {scenes.map((s, i) => (
                <Image
                  key={s.id}
                  src={heroScreens[s.id]}
                  alt={i === active ? s.alt : ""}
                  aria-hidden={i !== active}
                  fill
                  sizes="(min-width: 640px) 290px, 240px"
                  preload={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  className={cn(
                    "object-cover object-top transition-[opacity,transform] duration-700 ease-out",
                    i === active ? "translate-x-0 scale-100 opacity-100" : "translate-x-6 scale-105 opacity-0",
                  )}
                />
              ))}
              <span key={active} className="hero-scan pointer-events-none absolute inset-x-0 top-0 h-24" aria-hidden="true" />
            </PhoneFrame>
          </div>
        </div>

        {/* Notification for the current scene: a new one springs in each time */}
        <div
          key={scene.id}
          className={cn(
            "hero-toast absolute z-10 flex max-w-[85%] items-center gap-3 rounded-2xl border border-line-2 bg-surface/95 py-3 pl-3 pr-5 shadow-2xl shadow-shadow backdrop-blur",
            active % 2 === 0 ? "left-0 top-[22%]" : "right-0 top-[58%]",
          )}
          aria-hidden="true"
        >
          <span className="relative">
            <span className="hero-ping absolute inset-0 rounded-full bg-brand/40" />
            <IconWell icon={AlertIcon} tone={moduleVisuals[scene.id].tone} size="sm" className="relative" />
          </span>
          <span className="text-sm font-semibold leading-snug">{scene.alert}</span>
        </div>
      </div>

      {/* Module switcher with progress, and a pause button for the moving content */}
      <div
        role="group"
        aria-label={labels.group}
        className="relative z-10 mx-auto mt-2 flex w-fit max-w-full items-center gap-1.5 rounded-full border border-line bg-surface/90 p-1.5 backdrop-blur"
        onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        {scenes.map((s, i) => {
          const Icon = moduleVisuals[s.id].icon;
          const on = i === active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              aria-label={s.name}
              title={s.name}
              className={cn(
                "relative flex h-10 items-center justify-center overflow-hidden rounded-full transition-all duration-500",
                on ? "w-16 bg-brand-deep text-brand" : "w-10 text-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              <Icon className="size-5" aria-hidden="true" />
              {on ? (
                <span
                  className="hero-progress absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-brand"
                  style={{ animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={() => setActive((i + 1) % scenes.length)}
                />
              ) : null}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setStopped((v) => !v)}
          aria-label={stopped ? labels.play : labels.pause}
          title={stopped ? labels.play : labels.pause}
          className="ml-1 flex size-10 items-center justify-center rounded-full border border-line-2 text-fg hover:border-brand hover:text-brand motion-reduce:hidden"
        >
          {stopped ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
      </div>
      <p key={`name-${scene.id}`} className="hero-name mt-3 text-center text-sm font-semibold text-muted">
        {scene.name}
      </p>
    </div>
  );
}
