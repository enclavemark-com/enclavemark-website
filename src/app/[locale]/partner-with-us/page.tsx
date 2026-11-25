import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, FileCheck2, Handshake, MapPin, ReceiptText } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { ButtonLink, Faq, IconWell, PageHero, Steps, type Tone } from "@/components/ui";
import { serviceIcons, type ServiceKey } from "@/components/visuals";
import { PartnerForm } from "@/components/forms/PartnerForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/partner-with-us">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.partner, "/partner-with-us");
}

const whyVisuals: { icon: typeof MapPin; tone: Tone }[] = [
  { icon: MapPin, tone: "brand" },
  { icon: BadgeCheck, tone: "success" },
  { icon: Handshake, tone: "violet" },
  { icon: ReceiptText, tone: "amber" },
];

export default async function PartnerPage({ params }: PageProps<"/[locale]/partner-with-us">) {
  const { locale, t } = await getT(params);
  const pt = t.partner;
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <PageHero eyebrow={pt.eyebrow} title={pt.title} subtitle={pt.subtitle}>
        <ButtonLink href="#apply">
          {pt.applyCta}
          <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </PageHero>

      <section className="container-x py-16 sm:py-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">{pt.whyTitle}</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pt.why.map((item, i) => (
            <li key={item.title} className="card p-6">
              <IconWell icon={whyVisuals[i].icon} tone={whyVisuals[i].tone} />
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mt-1.5 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{pt.stepsTitle}</h2>
          <Steps items={pt.steps} className="mx-auto mt-10 max-w-5xl" />

          <h2 className="mt-16 text-center text-2xl font-bold">{pt.whoTitle}</h2>
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-2">
            {(Object.keys(t.serviceCategories) as ServiceKey[]).map((key) => {
              const Icon = serviceIcons[key];
              return (
                <li key={key} className="chip bg-surface">
                  <Icon className="size-4 text-brand" aria-hidden="true" />
                  {t.serviceCategories[key]}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="apply" className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">{pt.formTitle}</h2>
          <p className="mt-3 text-lg text-muted">{pt.formText}</p>
          <div className="mt-8 flex gap-4 rounded-2xl border border-line bg-surface p-5">
            <FileCheck2 className="mt-0.5 size-6 shrink-0 text-brand" aria-hidden="true" />
            <p className="text-sm text-muted">
              {pt.termsNote}{" "}
              <Link href={p("/partner-terms")} className="font-semibold text-brand hover:underline">
                {pt.termsLink}
              </Link>
            </p>
          </div>
        </div>
        <PartnerForm locale={locale} f={t.forms} categories={t.serviceCategories} />
      </section>

      <section className="container-x pb-20">
        <h2 className="text-center text-3xl font-bold">{pt.faqTitle}</h2>
        <Faq items={pt.faq} className="mx-auto mt-8 max-w-3xl" />
      </section>
    </>
  );
}
