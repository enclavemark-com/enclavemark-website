import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, CircleCheck, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import { ButtonLink, cn } from "@/components/ui";
import { HeroStage } from "./HeroStage";
import { Skyline } from "./Skyline";

/** Entrance delay for the staggered reveal. */
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.home.hero;
  const p = (path: string) => `/${locale}${path}`;

  // The headline rises word by word; everything after its comma gets the moving gradient.
  // Split on spaces only, so Hindi, Assamese and Bengali letters stay joined.
  const comma = h.title.lastIndexOf(",");
  const lead = comma >= 0 ? h.title.slice(0, comma + 1) : "";
  const words = [
    ...lead.split(" ").filter(Boolean).map((text) => ({ text, accent: false })),
    ...h.title.slice(comma + 1).split(" ").filter(Boolean).map((text) => ({ text, accent: true })),
  ];

  const alerts = { gate: h.floatGuest, finance: h.floatPaid, operations: h.floatBooked, experience: h.floatResolved };

  return (
    <section className="relative isolate overflow-hidden">
      {/* Background: drifting colour, a faint grid and a society skyline with lights coming on */}
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden="true">
        <div className="hero-blob absolute -left-32 -top-40 size-[34rem] rounded-full bg-brand/20 blur-[100px]" />
        <div className="hero-blob hero-blob-2 absolute -right-24 top-10 size-[30rem] rounded-full bg-violet/15 blur-[110px]" />
        <div className="hero-blob hero-blob-3 absolute bottom-0 left-1/3 size-[26rem] rounded-full bg-success/10 blur-[100px]" />
        <div className="hero-grid absolute inset-0" />
        <Skyline className="absolute inset-x-0 bottom-0 h-40 w-full sm:h-56" />
      </div>

      <div className="container-x grid items-center gap-10 pb-24 pt-8 sm:pb-28 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-16 lg:pt-8">
        <div>
          <div className="hero-enter" style={delay(0)}>
            <Link
              href={p("/pricing")}
              className="hero-shine relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-success/30 bg-success-deep px-3.5 py-1.5 text-sm font-semibold text-success transition-colors hover:border-success/60"
            >
              <Sparkles className="hero-twinkle size-4" aria-hidden="true" />
              {h.chip}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="eyebrow hero-enter mt-5 flex sm:mt-7 !tracking-[0.14em]" style={delay(80)}>
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            {site.tagline}
          </p>
          <h1 className="mt-4 text-[2.75rem] font-extrabold leading-[1.1] sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
            {words.map((word, i) => (
              <span key={`${word.text}-${i}`}>
                <span className={cn("hero-word", word.accent && "hero-accent")} style={delay(140 + i * 90)}>
                  {word.text}
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="hero-enter mt-6 max-w-xl text-lg text-muted sm:text-xl" style={delay(520)}>
            {h.subtitle}
          </p>
          <div className="hero-enter mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap" style={delay(640)}>
            <ButtonLink href={p("/contact")} className="hero-shine group relative overflow-hidden px-7">
              {t.common.bookDemo}
              <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={p("/pricing#get-started")} variant="secondary" className="px-7">
              {t.common.startPilot}
            </ButtonLink>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {h.points.map((point, i) => (
              <li key={point} className="hero-enter flex items-center gap-2" style={delay(760 + i * 100)}>
                <CircleCheck className="size-4.5 text-success" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <HeroStage
          labels={{ group: t.home.modules.title, pause: h.pause, play: h.play }}
          scenes={t.modules.map((m) => ({
            id: m.id,
            name: m.name,
            alert: alerts[m.id as keyof typeof alerts],
            alt: t.features.screenshotAlt.replace("{module}", m.name),
          }))}
        />
      </div>
    </section>
  );
}
