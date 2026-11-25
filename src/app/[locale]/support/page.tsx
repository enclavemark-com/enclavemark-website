import Link from "next/link";
import type { Metadata } from "next";
import { Clock, Mail, MessageSquareWarning, Siren, Trash2 } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site, whatsappLink } from "@/lib/site";
import { IconWell, PageHero } from "@/components/ui";
import { WhatsAppLink } from "@/components/layout/WhatsAppButton";
import { WhatsAppIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]/support">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.support, "/support");
}

export default async function SupportPage({ params }: PageProps<"/[locale]/support">) {
  const { locale, t } = await getT(params);
  const s = t.support;
  const p = (path: string) => `/${locale}${path}`;
  const whatsapp = whatsappLink(t.common.whatsappMessage);

  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />

      <section className="container-x grid gap-4 py-16 sm:py-20 md:grid-cols-2">
        <div className="card p-7">
          <IconWell icon={Mail} />
          <h2 className="mt-4 text-xl font-bold">{s.emailTitle}</h2>
          <p className="mt-2 text-muted">{s.emailText}</p>
          <a href={`mailto:${site.supportEmail}`} className="mt-4 inline-block font-semibold text-brand break-all hover:underline">
            {site.supportEmail}
          </a>
        </div>

        <div className="card p-7">
          <IconWell icon={Clock} tone="success" />
          <h2 className="mt-4 text-xl font-bold">{s.responseTitle}</h2>
          <p className="mt-2 text-muted">{s.responseText}</p>
        </div>

        {whatsapp ? (
          <div className="card p-7">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-success-deep text-whatsapp">
              <WhatsAppIcon className="size-6" />
            </span>
            <h2 className="mt-4 text-xl font-bold">{s.whatsappTitle}</h2>
            <p className="mt-2 text-muted">{s.whatsappText}</p>
            <WhatsAppLink href={whatsapp} location="support_page" className="btn btn-outline btn-sm mt-4">
              {t.common.chatOnWhatsApp}
            </WhatsAppLink>
          </div>
        ) : null}

        <div className="card p-7">
          <IconWell icon={MessageSquareWarning} tone="violet" />
          <h2 className="mt-4 text-xl font-bold">{s.inAppTitle}</h2>
          <p className="mt-2 text-muted">{s.inAppText}</p>
        </div>

        <div className="card border-danger/30 p-7 md:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <IconWell icon={Siren} tone="danger" />
            <div>
              <h2 className="text-xl font-bold">{s.urgentTitle}</h2>
              <p className="mt-1 text-muted">{s.urgentText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-20">
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center">
          <Trash2 className="size-5 text-muted" aria-hidden="true" />
          <p className="text-fg/90">{s.deletionText}</p>
          <Link href={p("/data-deletion")} className="font-semibold text-brand hover:underline">
            {s.deletionCta}
          </Link>
        </div>
      </section>
    </>
  );
}
