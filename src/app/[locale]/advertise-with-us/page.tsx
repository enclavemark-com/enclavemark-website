import Link from "next/link";
import type { Metadata } from "next";
import { Building2, CalendarClock, Home, LayoutGrid, MapPin, Megaphone, ShieldCheck, Store, Target } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site } from "@/lib/site";
import { ButtonLink, IconWell, PhoneFrame, Steps } from "@/components/ui";
import { AdvertiserForm } from "@/components/forms/AdvertiserForm";

export async function generateMetadata({ params }: PageProps<"/[locale]/advertise-with-us">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.advertise, "/advertise-with-us");
}

export default async function AdvertisePage({ params }: PageProps<"/[locale]/advertise-with-us">) {
  const { locale, t } = await getT(params);
  const ad = t.advertise;
  const p = (path: string) => `/${locale}${path}`;
  const audienceIcons = [Home, Building2, MapPin, CalendarClock];
  const formatIcons = [Store, LayoutGrid, Megaphone, Target];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line/60 bg-gradient-to-br from-brand-deep via-brand-deeper to-bg">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(139,189,229,0.25)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="eyebrow">{ad.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl lg:text-6xl">{ad.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-muted">{ad.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#enquire">{ad.ctaKit}</ButtonLink>
              <ButtonLink href="#enquire" variant="outline">
                {ad.ctaEnquire}
              </ButtonLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[270px]">
            <PhoneFrame src="/screens/home.webp" alt={t.screenCaptions.home} sizes="270px" preload />
            {/* Illustrative sponsored placement */}
            <div className="absolute -left-14 top-[58%] hidden w-56 rounded-2xl border border-line-2 bg-surface/95 p-4 shadow-2xl shadow-shadow backdrop-blur sm:block" aria-hidden="true">
              <p className="tag bg-amber-deep text-amber">Ad</p>
              <p className="mt-2 text-sm font-semibold">{ad.formats[2].title}</p>
              <div className="mt-2 h-2 w-4/5 rounded-full bg-line-2" />
              <div className="mt-1.5 h-2 w-3/5 rounded-full bg-line-2" />
            </div>
          </div>
        </div>
      </section>

      {/* Audience (no numbers until they are real) */}
      <section className="container-x py-16 sm:py-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">{ad.audienceTitle}</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ad.audience.map((item, i) => (
            <li key={item.title} className="card p-6">
              <IconWell icon={audienceIcons[i]} />
              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
              <p className="mt-1.5 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm text-subtle">{ad.audienceNote}</p>
      </section>

      {/* Formats */}
      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{ad.formatsTitle}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {ad.formats.map((item, i) => (
              <li key={item.title} className="card flex gap-5 p-6 sm:p-7">
                <IconWell icon={formatIcons[i]} size="lg" />
                <div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-1.5 text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-subtle">{ad.formatsNote}</p>

          <h2 className="mt-16 text-center text-3xl font-bold">{ad.howTitle}</h2>
          <Steps items={ad.how} className="mt-10" />
        </div>
      </section>

      {/* Trust */}
      <section className="container-x pt-16 sm:pt-20">
        <div className="card flex flex-col gap-5 border-success/25 p-7 sm:flex-row sm:items-center sm:p-9">
          <IconWell icon={ShieldCheck} tone="success" size="lg" />
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{ad.trustTitle}</h2>
            <p className="mt-2 text-muted">{ad.trustText}</p>
          </div>
          <Link href={p("/advertising-policy")} className="shrink-0 font-semibold text-brand hover:underline">
            {ad.policyLink}
          </Link>
        </div>
      </section>

      {/* Enquiry form + media kit */}
      <section id="enquire" className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">{ad.formTitle}</h2>
          <p className="mt-3 text-lg text-muted">{ad.formText}</p>
        </div>
        <AdvertiserForm locale={locale} f={t.forms} mediaKit={{ href: site.mediaKitPath, label: ad.kitDownload }} />
      </section>
    </>
  );
}
