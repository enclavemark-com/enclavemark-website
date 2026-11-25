import type { Metadata } from "next";
import { ChevronDown, CircleCheck } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { ButtonLink, IconWell, PageHero, PhoneFrame, cn } from "@/components/ui";
import { moduleVisuals } from "@/components/visuals";

export async function generateMetadata({ params }: PageProps<"/[locale]/features">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.features, "/features");
}

export default async function FeaturesPage({ params }: PageProps<"/[locale]/features">) {
  const { locale, t } = await getT(params);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <PageHero eyebrow={t.features.eyebrow} title={t.features.title} subtitle={t.features.subtitle}>
        {t.modules.map((m) => {
          const v = moduleVisuals[m.id];
          return (
            <a key={m.id} href={`#${m.id}`} className="chip hover:border-brand">
              <v.icon className="size-4 text-brand" aria-hidden="true" />
              {m.name}
            </a>
          );
        })}
      </PageHero>

      <div className="container-x space-y-6 py-16 sm:py-20">
        {t.modules.map((m, i) => {
          const v = moduleVisuals[m.id];
          return (
            <section
              key={m.id}
              id={m.id}
              aria-labelledby={`${m.id}-title`}
              className="card grid items-center gap-10 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
            >
              <div className={cn(i % 2 === 1 && "lg:order-2")}>
                <div className="flex items-center gap-4">
                  <IconWell icon={v.icon} tone={v.tone} size="lg" />
                  <span className="font-display text-sm font-bold uppercase tracking-widest text-subtle">
                    {String.fromCharCode(65 + i)}
                  </span>
                </div>
                <h2 id={`${m.id}-title`} className="mt-5 text-3xl font-bold sm:text-4xl">
                  {m.name}
                </h2>
                <p className="mt-3 text-lg text-muted">{m.description}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {m.features.map((feat) => (
                    <li key={feat.title} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-sm text-fg/90">
                      <CircleCheck className="size-4 text-success" aria-hidden="true" />
                      {feat.title}
                    </li>
                  ))}
                </ul>

                <details className="group mt-6 rounded-2xl border border-line bg-bg/50">
                  <summary className="flex items-center justify-between gap-3 px-5 py-4 font-semibold text-brand">
                    <span className="group-open:hidden">{t.common.learnMore}</span>
                    <span className="hidden group-open:inline">{t.common.showLess}</span>
                    <ChevronDown className="size-5 transition-transform group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <dl className="grid gap-5 border-t border-line px-5 py-5 sm:grid-cols-2">
                    {m.features.map((feat) => (
                      <div key={feat.title}>
                        <dt className="font-semibold text-fg">{feat.title}</dt>
                        <dd className="mt-1 text-sm text-muted">{feat.text}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              </div>

              <div className={cn("mx-auto w-full max-w-[260px]", i % 2 === 1 && "lg:order-1")}>
                <PhoneFrame src={v.screen} alt={t.features.screenshotAlt.replace("{module}", m.name)} sizes="260px" />
              </div>
            </section>
          );
        })}

        <div className="pt-10 text-center">
          <p className="text-lg text-muted">{t.features.moreNote}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href={p("/contact")}>{t.common.bookDemo}</ButtonLink>
            <ButtonLink href={p("/pricing#get-started")} variant="secondary">
              {t.common.startPilot}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
