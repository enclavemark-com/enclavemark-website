import type { Metadata } from "next";
import { GraduationCap, Settings2, UserCheck } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { ButtonLink, IconWell, PageHero, cn } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[locale]/how-it-works">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.howItWorks, "/how-it-works");
}

export default async function HowItWorksPage({ params }: PageProps<"/[locale]/how-it-works">) {
  const { locale, t } = await getT(params);
  const p = (path: string) => `/${locale}${path}`;
  const promiseIcons = [Settings2, GraduationCap, UserCheck];

  return (
    <>
      <PageHero eyebrow={t.howItWorks.eyebrow} title={t.howItWorks.title} subtitle={t.howItWorks.subtitle} />

      <section className="container-x py-16 sm:py-20">
        {/* Timeline: vertical on all sizes keeps long translations readable */}
        <ol className="relative mx-auto max-w-4xl">
          {t.phases.map((phase, i) => {
            const isPilot = i === 3;
            return (
              <li key={phase.label} className="relative grid grid-cols-[3rem_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[4rem_1fr] sm:gap-6">
                {i < t.phases.length - 1 ? (
                  <span className="absolute left-6 top-14 h-[calc(100%-3.5rem)] w-px bg-line-2 sm:left-8" aria-hidden="true" />
                ) : null}
                <span
                  className={cn(
                    "relative z-10 inline-flex size-12 items-center justify-center rounded-full font-display text-lg font-bold sm:size-16 sm:text-xl",
                    isPilot ? "bg-success-deep text-success ring-2 ring-success/40" : "bg-brand-deep text-brand",
                  )}
                >
                  {i}
                </span>
                <div className={cn("card p-6 sm:p-7", isPilot && "border-success/30")}>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-sm font-semibold uppercase tracking-wider text-subtle">{phase.label}</span>
                    <span className={cn("tag", isPilot ? "bg-success-deep text-success" : "bg-brand-deep text-brand")}>
                      {phase.timing}
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold">{phase.name}</h2>
                  <p className="mt-2 text-muted">{phase.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{t.howItWorks.promiseTitle}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {t.howItWorks.promises.map((item, i) => (
              <li key={item.title} className="card p-7">
                <IconWell icon={promiseIcons[i]} />
                <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={p("/contact")}>{t.common.bookDemo}</ButtonLink>
            <ButtonLink href={p("/pricing#get-started")} variant="secondary">
              {t.common.startPilot}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
