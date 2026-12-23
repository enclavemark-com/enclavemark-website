import type { Metadata } from "next";
import { Clock, Mail, Phone } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site, whatsappLink } from "@/lib/site";
import { IconWell, PageHero } from "@/components/ui";
import { LeadForm } from "@/components/forms/LeadForm";
import { WhatsAppLink } from "@/components/layout/WhatsAppButton";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale, t } = await getT(params);
  return pageMetadata(locale, t.meta.contact, "/contact");
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale, t } = await getT(params);
  const c = t.contact;
  const whatsapp = whatsappLink(t.common.whatsappMessage);

  const channel = "flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-brand/40";

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />

      <section className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.35fr_1fr]">
        <div id="demo">
          <LeadForm type="demo" toggle={{ demo: c.tabDemo, contact: c.tabContact }} locale={locale} f={t.forms} />
        </div>

        <aside className="space-y-8">
          <div className="card p-7">
            <h2 className="text-xl font-bold">{c.nextTitle}</h2>
            <ol className="mt-5 space-y-4">
              {c.next.map((step, i) => (
                <li key={step} className="flex gap-3">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-deep text-sm font-bold text-brand">
                    {i + 1}
                  </span>
                  <span className="text-fg/90">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-bold">{c.channelsTitle}</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className={channel}>
                  <IconWell icon={Mail} size="sm" />
                  <span>
                    <span className="block text-sm text-muted">{c.email}</span>
                    <span className="font-semibold break-all">{site.email}</span>
                  </span>
                </a>
              </li>
              {whatsapp ? (
                <li>
                  <WhatsAppLink href={whatsapp} location="contact_page" className={channel}>
                    <span className="inline-flex size-10 items-center justify-center rounded-full bg-success-deep text-whatsapp">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm text-muted">{c.whatsapp}</span>
                      <span className="font-semibold">{t.common.chatOnWhatsApp}</span>
                    </span>
                  </WhatsAppLink>
                </li>
              ) : null}
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={channel}>
                    <IconWell icon={Phone} size="sm" />
                    <span>
                      <span className="block text-sm text-muted">{c.phone}</span>
                      <span className="font-semibold">{site.phone}</span>
                    </span>
                  </a>
                </li>
              ) : null}
              <li>
                <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className={channel}>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-deep text-brand">
                    <LinkedInIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{c.linkedin}</span>
                    <span className="font-semibold">Enclavemark</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className={channel}>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-violet-deep text-violet">
                    <InstagramIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{c.instagram}</span>
                    <span className="font-semibold">{site.instagramHandle}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer" className={channel}>
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-brand-deep text-brand">
                    <FacebookIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{c.facebook}</span>
                    <span className="font-semibold">Enclavemark</span>
                  </span>
                </a>
              </li>
            </ul>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Clock className="size-4 text-brand" aria-hidden="true" />
              {c.responseTime}
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
