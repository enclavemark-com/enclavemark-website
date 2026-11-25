import type { Metadata } from "next";
import { ArrowRight, Briefcase, Home, Search, ShieldCheck, Phone } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { ButtonLink, CheckList, IconWell, PageHero, PhoneFrame } from "@/components/ui";
import { serviceIcons, type ServiceKey } from "@/components/visuals";

export async function generateMetadata({ params }: PageProps<"/[locale]/services">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.services, "/services");
}

export default async function ServicesPage({ params }: PageProps<"/[locale]/services">) {
  const { locale, t } = await getT(params);
  const s = t.services;
  const p = (path: string) => `/${locale}${path}`;
  const howIcons = [Search, ShieldCheck, Phone];

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle}>
        <ButtonLink href={p("/partner-with-us")}>
          {t.common.partnerWithUs}
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        <ButtonLink href={p("/download")} variant="secondary">
          {t.common.downloadApp}
        </ButtonLink>
      </PageHero>

      <section className="container-x grid gap-6 py-16 sm:py-20 md:grid-cols-2">
        <div className="card p-8 sm:p-10">
          <IconWell icon={Home} tone="success" size="lg" />
          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{s.residentsTitle}</h2>
          <p className="mt-2 text-lg text-muted">{s.residentsLead}</p>
          <CheckList items={s.residentsPoints} className="mt-6" />
        </div>
        <div className="card border-brand/25 bg-brand-deeper p-8 sm:p-10">
          <IconWell icon={Briefcase} size="lg" />
          <h2 className="mt-5 text-2xl font-bold sm:text-3xl">{s.providersTitle}</h2>
          <p className="mt-2 text-lg text-muted">{s.providersLead}</p>
          <CheckList items={s.providersPoints} className="mt-6" />
          <ButtonLink href={p("/partner-with-us")} className="mt-8">
            {t.common.partnerWithUs}
          </ButtonLink>
        </div>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{s.categoriesTitle}</h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {(Object.keys(t.serviceCategories) as ServiceKey[]).map((key) => (
              <li key={key} className="card flex flex-col items-center gap-3 p-6 text-center">
                <IconWell icon={serviceIcons[key]} size="lg" />
                <span className="font-semibold">{t.serviceCategories[key]}</span>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-success/25 bg-success-deep/60 px-6 py-5 text-center text-fg/90">
            {s.residentsCanList}
          </p>
        </div>
      </section>

      <section className="container-x grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">{s.howTitle}</h2>
          <ol className="mt-8 space-y-6">
            {s.how.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <IconWell icon={howIcons[i]} />
                <div>
                  <h3 className="text-lg font-bold">
                    {i + 1}. {step.title}
                  </h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mx-auto w-full max-w-[270px]">
          <PhoneFrame src="/screens/services.webp" alt={t.screenCaptions.services} sizes="270px" />
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="card flex flex-col gap-6 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">{s.ctaTitle}</h2>
          <p className="text-muted">{s.ctaText}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href={p("/partner-with-us")}>{t.common.partnerWithUs}</ButtonLink>
            <ButtonLink href={p("/download")} variant="secondary">
              {t.common.downloadApp}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
