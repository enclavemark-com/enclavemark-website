import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Banknote,
  BadgeCheck,
  BookOpen,
  CircleCheck,
  LayoutGrid,
  Megaphone,
  MessagesSquare,
  NotebookPen,
  Sparkles,
  Store,
  Target,
  Wrench,
  UserCheck,
} from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site, whatsappLink } from "@/lib/site";
import { ButtonLink, Faq, IconWell, PhoneFrame, SectionHeading, Steps } from "@/components/ui";
import { appScreens, moduleVisuals, roleScreens, serviceIcons, type ServiceKey } from "@/components/visuals";
import { RoleTabs } from "@/components/home/RoleTabs";
import { ScreenCarousel } from "@/components/home/ScreenCarousel";
import { WhatsAppLink } from "@/components/layout/WhatsAppButton";
import { WhatsAppIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.home, "", { absoluteTitle: true });
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale, t } = await getT(params);
  const h = t.home;
  const p = (path: string) => `/${locale}${path}`;
  const problemIcons = [NotebookPen, MessagesSquare, Banknote, BookOpen];
  const adIcons = [Store, LayoutGrid, Megaphone, Target];
  const whatsapp = whatsappLink(t.common.whatsappMessage);

  return (
    <>
      {/* 1. Hero */}
      <section className="glow relative overflow-hidden">
        <div className="container-x grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <Link
              href={p("/pricing")}
              className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-success-deep px-3.5 py-1.5 text-sm font-semibold text-success transition-colors hover:border-success/50"
            >
              <Sparkles className="size-4" aria-hidden="true" />
              {h.hero.chip}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="eyebrow mt-7 flex !tracking-[0.14em]">{site.tagline}</p>
            <h1 className="mt-3 text-[2.6rem] font-extrabold leading-[1.08] sm:text-6xl lg:text-[4.25rem]">{h.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">{h.hero.subtitle}</p>
            <div className="mt-9 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <ButtonLink href={p("/contact")} className="px-7">
                {t.common.bookDemo}
                <ArrowRight className="size-4.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={p("/pricing#get-started")} variant="secondary" className="px-7">
                {t.common.startPilot}
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {h.hero.points.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CircleCheck className="size-4.5 text-success" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[310px]">
            <div className="absolute -inset-10 -z-10 rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
            <PhoneFrame src="/screens/home.webp" alt={h.hero.phoneAlt} preload sizes="(min-width: 640px) 310px, 290px" />
            <FloatingChip className="-left-16 top-24" tone="success" icon={UserCheck} label={h.hero.floatGuest} />
            <FloatingChip className="-right-14 top-[46%]" tone="brand" icon={Banknote} label={h.hero.floatPaid} />
            <FloatingChip className="-left-12 bottom-20" tone="violet" icon={Wrench} label={h.hero.floatResolved} />
          </div>
        </div>
      </section>

      {/* 2. Problem strip */}
      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <SectionHeading eyebrow={h.problem.eyebrow} title={h.problem.title} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {h.problem.items.map((item, i) => (
              <li key={item.title} className="card p-6">
                <IconWell icon={problemIcons[i]} tone="danger" />
                <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 flex items-center justify-center gap-3 text-center text-lg font-semibold sm:text-xl">
            <CircleCheck className="size-6 shrink-0 text-success" aria-hidden="true" />
            {h.problem.resolution}
          </p>
        </div>
      </section>

      {/* 3. Four modules */}
      <section className="container-x py-20 sm:py-24">
        <SectionHeading eyebrow={h.modules.eyebrow} title={h.modules.title} subtitle={h.modules.subtitle} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.modules.map((m) => {
            const v = moduleVisuals[m.id];
            return (
              <li key={m.id}>
                <Link
                  href={p(`/features#${m.id}`)}
                  className="card group flex h-full flex-col p-6 transition-colors hover:border-brand/40 hover:bg-surface-2"
                >
                  <IconWell icon={v.icon} tone={v.tone} size="lg" />
                  <h3 className="mt-5 text-xl font-bold">{m.name}</h3>
                  <p className="mt-2 flex-1 text-muted">{m.short}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand">
                    {t.common.learnMore}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 4. Role-based benefits */}
      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-20 sm:py-24">
          <SectionHeading eyebrow={h.roles.eyebrow} title={h.roles.title} subtitle={h.roles.subtitle} className="mb-10" />
          <RoleTabs
            roles={t.roles.map((r) => ({ ...r, screen: roleScreens[r.id] }))}
            link={{ href: p("/who-its-for"), label: h.roles.link }}
          />
        </div>
      </section>

      {/* 5. How it works */}
      <section className="container-x py-20 sm:py-24">
        <SectionHeading eyebrow={h.steps.eyebrow} title={h.steps.title} subtitle={h.steps.subtitle} />
        <Steps items={h.steps.items} className="mt-12" />
        <div className="mt-8 text-center">
          <Link href={p("/how-it-works")} className="inline-flex items-center gap-2 font-semibold text-brand hover:underline">
            {h.steps.link}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. Free pilot month banner */}
      <section className="container-x pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#9cc8ea] via-[#86b9e0] to-[#5f9bd0] px-6 py-12 text-brand-ink sm:px-12 sm:py-14">
          <div className="absolute -right-16 -top-16 size-64 rounded-full bg-white/20 blur-2xl" aria-hidden="true" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-ink/10 px-3 py-1 text-sm font-bold">
                <Sparkles className="size-4" aria-hidden="true" />
                {t.pricing.pilotBadge}
              </p>
              <h2 className="mt-4 text-3xl font-extrabold sm:text-4xl lg:text-5xl">{h.pilot.title}</h2>
              <p className="mt-4 text-lg font-medium text-brand-ink/80">{h.pilot.text}</p>
            </div>
            <Link
              href={p("/pricing#get-started")}
              className="btn shrink-0 bg-brand-ink px-8 text-lg text-white hover:bg-[#13283f]"
            >
              {t.common.startPilot}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Services */}
      <section className="border-y border-line bg-bg-2">
        <div className="container-x grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading align="left" eyebrow={h.services.eyebrow} title={h.services.title} subtitle={h.services.subtitle} />
            <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {(Object.keys(t.serviceCategories) as ServiceKey[]).slice(0, 9).map((key) => (
                <li key={key} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-3 py-3">
                  <IconWell icon={serviceIcons[key]} size="sm" />
                  <span className="text-sm font-medium">{t.serviceCategories[key]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">+ {h.services.more}</p>

            <div className="card mt-8 flex flex-col gap-5 border-brand/25 bg-brand-deeper p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-lg font-bold">{h.services.partnerTitle}</p>
                <p className="text-muted">{h.services.partnerText}</p>
              </div>
              <ButtonLink href={p("/partner-with-us")} className="shrink-0">
                {t.common.partnerWithUs}
                <ArrowRight className="size-4" aria-hidden="true" />
              </ButtonLink>
            </div>
            <Link href={p("/services")} className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline">
              {h.services.link}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-[280px]">
            <PhoneFrame src="/screens/services.webp" alt={t.screenCaptions.services} sizes="280px" />
            <p className="tag absolute -left-6 bottom-24 hidden bg-success-deep text-success shadow-xl sm:inline-flex">
              <BadgeCheck className="size-4" aria-hidden="true" />
              {h.services.verified}
            </p>
          </div>
        </div>
      </section>

      {/* 8. Advertise With Us band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-deep via-[#0e2033] to-bg">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(139,189,229,0.25)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
        <div className="container-x relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="eyebrow">{h.advertise.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{h.advertise.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">{h.advertise.text}</p>
            <ButtonLink href={p("/advertise-with-us")} className="mt-8">
              {t.common.advertiseWithUs}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {h.advertise.points.map((point, i) => (
              <li key={point} className="rounded-3xl border border-brand/15 bg-bg/60 p-6 backdrop-blur">
                <IconWell icon={adIcons[i]} />
                <p className="mt-4 font-semibold">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. App screenshots */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow={h.screens.eyebrow} title={h.screens.title} subtitle={h.screens.subtitle} />
        </div>
        <div className="mt-12">
          <ScreenCarousel
            screens={appScreens.map((s) => ({ src: s.src, caption: t.screenCaptions[s.caption] }))}
            labels={{ prev: h.screens.prev, next: h.screens.next }}
          />
        </div>
      </section>

      {/* 10. Trust section intentionally omitted until there are real numbers, logos and testimonials (per brief). */}

      {/* 11. FAQ preview and final call-to-action */}
      <section className="border-t border-line bg-bg-2">
        <div className="container-x grid gap-12 py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{h.faq.title}</h2>
            <Faq items={h.faq.items} className="mt-8" />
            <p className="mt-6 text-muted">
              {h.faq.more}{" "}
              <Link href={p("/contact")} className="font-semibold text-brand hover:underline">
                {h.faq.moreCta}
              </Link>
            </p>
          </div>
          <div className="lg:pt-16">
            <div className="card sticky top-28 p-8">
              <h2 className="text-2xl font-bold sm:text-3xl">{h.final.title}</h2>
              <p className="mt-3 text-muted">{h.final.text}</p>
              <div className="mt-7 grid gap-3">
                <ButtonLink href={p("/contact")}>{t.common.bookDemo}</ButtonLink>
                <ButtonLink href={p("/pricing#get-started")} variant="secondary">
                  {t.common.startPilot}
                </ButtonLink>
                {whatsapp ? (
                  <WhatsAppLink href={whatsapp} location="home_final_cta" className="btn btn-outline">
                    <WhatsAppIcon className="size-5 text-whatsapp" />
                    {t.common.chatOnWhatsApp}
                  </WhatsAppLink>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FloatingChip({
  className,
  tone,
  icon,
  label,
}: {
  className: string;
  tone: "success" | "brand" | "violet";
  icon: typeof Banknote;
  label: string;
}) {
  return (
    <div
      className={`absolute hidden items-center gap-3 rounded-2xl border border-line-2 bg-surface/95 py-2.5 pl-2.5 pr-4 shadow-2xl shadow-black/50 backdrop-blur sm:flex ${className}`}
      aria-hidden="true"
    >
      <IconWell icon={icon} tone={tone} size="sm" />
      <span className="whitespace-nowrap text-sm font-semibold">{label}</span>
    </div>
  );
}
