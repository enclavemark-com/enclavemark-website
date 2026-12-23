import Image from "next/image";
import type { Metadata } from "next";
import { HeartHandshake, Languages, Lock, Mail, Sparkle, Users } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site } from "@/lib/site";
import { team } from "@/content/team";
import { ButtonLink, IconWell, PageHero, type Tone } from "@/components/ui";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.about, "/about");
}

const valueVisuals: { icon: typeof Sparkle; tone: Tone }[] = [
  { icon: Sparkle, tone: "brand" },
  { icon: HeartHandshake, tone: "success" },
  { icon: Languages, tone: "violet" },
  { icon: Lock, tone: "amber" },
];

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale, t } = await getT(params);
  const a = t.about;
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} subtitle={a.subtitle} />

      <section className="container-x grid gap-6 py-16 sm:py-20 lg:grid-cols-2">
        <div className="card p-8 sm:p-10">
          <p className="eyebrow">{a.missionTitle}</p>
          <p className="mt-4 font-display text-2xl font-bold leading-snug sm:text-3xl">{a.missionText}</p>
        </div>
        <div className="card p-8 sm:p-10">
          <h2 className="text-2xl font-bold">{a.storyTitle}</h2>
          <div className="mt-4 space-y-4 text-muted">
            {a.story.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg-2">
        <div className="container-x py-16 sm:py-20">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">{a.valuesTitle}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => (
              <li key={v.title} className="card p-6">
                <IconWell icon={valueVisuals[i].icon} tone={valueVisuals[i].tone} />
                <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                <p className="mt-1.5 text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-16 sm:py-20">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">{a.teamTitle}</h2>
        {team.length ? (
          // Flex + fixed widths keep the last row centred (5 people do not fill a 3-column grid)
          <ul className="mt-10 flex flex-wrap justify-center gap-6">
            {team.map((m) => (
              <li
                key={m.name}
                className="card group w-full max-w-sm overflow-hidden sm:w-[calc((100%-1.5rem)/2)] sm:max-w-none lg:w-[calc((100%-3rem)/3)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                  <Image
                    src={m.photo}
                    alt={`${m.name}, ${a.roles[m.role]}`}
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 90vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{m.name}</h3>
                  <p className="mt-0.5 text-sm font-semibold text-brand">{a.roles[m.role]}</p>
                  {m.bio ? <p className="mt-3 text-muted">{m.bio}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card mx-auto mt-8 flex max-w-xl items-center gap-4 p-6">
            <IconWell icon={Users} />
            <p className="text-muted">{a.teamPending}</p>
          </div>
        )}
      </section>

      <section className="container-x pb-20">
        <div className="card flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">{a.contactTitle}</h2>
            <p className="mt-2 text-muted">{a.contactText}</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 text-fg hover:text-brand">
                <Mail className="size-4 text-brand" aria-hidden="true" />
                {site.email}
              </a>
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg hover:text-brand">
                <LinkedInIcon className="size-4 text-brand" />
                {site.linkedinLabel}
              </a>
              <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg hover:text-brand">
                <InstagramIcon className="size-4 text-brand" />
                {site.instagramHandle}
              </a>
              <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg hover:text-brand">
                <FacebookIcon className="size-4 text-brand" />
                {site.facebookLabel}
              </a>
            </div>
          </div>
          <ButtonLink href={p("/contact")} className="shrink-0">
            {t.common.contactUs}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
