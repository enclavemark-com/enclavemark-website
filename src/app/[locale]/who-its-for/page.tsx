import type { Metadata } from "next";
import { Shield, UserRound, Users, Truck } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { ButtonLink, CheckList, IconWell, PageHero, PhoneFrame, cn, type Tone } from "@/components/ui";
import { roleScreens } from "@/components/visuals";

export async function generateMetadata({ params }: PageProps<"/[locale]/who-its-for">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.whoItsFor, "/who-its-for");
}

const roleIcons: Record<string, { icon: typeof Users; tone: Tone }> = {
  committee: { icon: Users, tone: "brand" },
  resident: { icon: UserRound, tone: "success" },
  visitor: { icon: Truck, tone: "violet" },
  guard: { icon: Shield, tone: "amber" },
};

export default async function WhoItsForPage({ params }: PageProps<"/[locale]/who-its-for">) {
  const { locale, t } = await getT(params);
  const p = (path: string) => `/${locale}${path}`;

  return (
    <>
      <PageHero eyebrow={t.whoItsFor.eyebrow} title={t.whoItsFor.title} subtitle={t.whoItsFor.subtitle}>
        {t.roles.map((r) => (
          <a key={r.id} href={`#${r.id}`} className="chip hover:border-brand">
            {r.tab}
          </a>
        ))}
      </PageHero>

      <div className="container-x space-y-6 py-16 sm:py-20">
        {t.roles.map((role, i) => {
          const v = roleIcons[role.id];
          return (
            <section
              key={role.id}
              id={role.id}
              aria-labelledby={`${role.id}-title`}
              className="card grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16"
            >
              <div className={cn(i % 2 === 1 && "lg:order-2")}>
                <IconWell icon={v.icon} tone={v.tone} size="lg" />
                <h2 id={`${role.id}-title`} className="mt-5 text-3xl font-bold sm:text-4xl">
                  {role.title}
                </h2>
                <p className="mt-3 text-lg text-muted">{role.intro}</p>
                <CheckList items={role.benefits} className="mt-7" />
              </div>
              <div className={cn("mx-auto w-full max-w-[250px]", i % 2 === 1 && "lg:order-1")}>
                <PhoneFrame src={roleScreens[role.id]} alt={role.title} sizes="250px" />
              </div>
            </section>
          );
        })}

        <div className="flex flex-wrap justify-center gap-3 pt-10">
          <ButtonLink href={p("/contact")}>{t.common.bookDemo}</ButtonLink>
          <ButtonLink href={p("/download")} variant="secondary">
            {t.common.downloadApp}
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
