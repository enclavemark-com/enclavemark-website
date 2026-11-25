import type { Metadata } from "next";
import { CalendarCheck, FileText, LayoutGrid, Sparkles, Scale } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { CheckList, IconWell, PageHero } from "@/components/ui";
import { LeadForm } from "@/components/forms/LeadForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/pricing">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.pricing, "/pricing");
}

export default async function PricingPage({ params }: PageProps<"/[locale]/pricing">) {
  const { locale, t } = await getT(params);
  const pr = t.pricing;
  const howIcons = [CalendarCheck, FileText, LayoutGrid];

  return (
    <>
      <PageHero eyebrow={pr.eyebrow} title={pr.title} subtitle={pr.subtitle} />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Free pilot month: prominent, as the brief requires */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#9cc8ea] via-[#86b9e0] to-[#5f9bd0] p-8 text-brand-ink sm:p-10">
            <p className="inline-flex items-center gap-2 rounded-full bg-brand-ink/10 px-3 py-1 text-sm font-bold">
              <Sparkles className="size-4" aria-hidden="true" />
              {pr.pilotBadge}
            </p>
            <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">{pr.pilotTitle}</h2>
            <p className="mt-3 text-lg font-medium text-brand-ink/80">{pr.pilotText}</p>
            <ul className="mt-6 space-y-3">
              {pr.pilotPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-ink text-white">✓</span>
                  {point}
                </li>
              ))}
            </ul>
            <a href="#get-started" className="btn mt-8 bg-brand-ink px-8 text-white hover:bg-[#13283f]">
              {t.common.startPilot}
            </a>
          </div>

          <div className="card p-8 sm:p-10">
            <h2 className="text-2xl font-bold sm:text-3xl">{pr.howTitle}</h2>
            <ol className="mt-6 space-y-6">
              {pr.how.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <IconWell icon={howIcons[i]} />
                  <div>
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-1 text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 rounded-2xl border border-line bg-bg/60 p-5">
              <p className="flex items-center gap-2 font-semibold">
                <Scale className="size-5 text-brand" aria-hidden="true" />
                {pr.whyTitle}
              </p>
              <p className="mt-2 text-sm text-muted">{pr.whyText}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="get-started" className="border-t border-line bg-bg-2">
        <div className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{pr.formTitle}</h2>
            <p className="mt-3 text-lg text-muted">{pr.formText}</p>
            <CheckList items={pr.pilotPoints} className="mt-8" />
          </div>
          <LeadForm type="quote" locale={locale} f={t.forms} />
        </div>
      </section>
    </>
  );
}
