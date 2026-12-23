import Link from "next/link";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";
import { Logo } from "./Header";
import { CurrentYear } from "./CurrentYear";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const p = (path: string) => `/${locale}${path}`;

  const columns = [
    {
      title: t.footer.product,
      links: [
        { href: p("/features"), label: t.nav.features },
        { href: p("/who-its-for"), label: t.nav.whoItsFor },
        { href: p("/how-it-works"), label: t.nav.howItWorks },
        { href: p("/pricing"), label: t.nav.pricing },
        { href: p("/download"), label: t.nav.download },
      ],
    },
    {
      title: t.footer.grow,
      links: [
        { href: p("/services"), label: t.nav.services },
        { href: p("/partner-with-us"), label: t.common.partnerWithUs },
        { href: p("/advertise-with-us"), label: t.common.advertiseWithUs },
      ],
    },
    {
      title: t.footer.company,
      links: [
        { href: p("/about"), label: t.nav.about },
        { href: p("/contact"), label: t.common.bookDemo },
        { href: p("/support"), label: t.nav.support },
      ],
    },
    {
      title: t.footer.legal,
      links: [
        { href: p("/privacy-policy"), label: t.legalTitles.privacy },
        { href: p("/terms"), label: t.legalTitles.terms },
        { href: p("/refund-policy"), label: t.legalTitles.refund },
        { href: p("/data-deletion"), label: t.legalTitles.deletion },
        { href: p("/partner-terms"), label: t.legalTitles.partnerTerms },
        { href: p("/advertising-policy"), label: t.legalTitles.adPolicy },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-bg-2">
      {/* Free pilot call-to-action, repeated on every page */}
      <div className="container-x pt-14">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand/20 bg-gradient-to-br from-brand-deep via-brand-deeper to-surface px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <p className="tag bg-success-deep text-success">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {t.pricing.pilotBadge}
            </p>
            <h2 className="mt-4 text-3xl font-bold">{t.footer.ctaTitle}</h2>
            <p className="mt-2 text-muted">{t.footer.ctaText}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-0 lg:justify-end">
            <Link href={p("/contact")} className="btn btn-primary">
              {t.common.bookDemo}
            </Link>
            <Link href={p("/partner-with-us")} className="btn btn-outline">
              {t.common.partnerWithUs}
            </Link>
            <Link href={p("/advertise-with-us")} className="btn btn-outline">
              {t.common.advertiseWithUs}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Logo locale={locale} className="inline-block rounded-xl" />
          <p className="mt-1 text-sm font-medium text-brand">{site.tagline}</p>
          <p className="mt-4 max-w-sm text-sm text-muted">{t.footer.about}</p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">{t.footer.businessDetails}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="font-medium text-fg/90">{site.legalName}</li>
              {site.address ? (
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                  <span>{site.address}</span>
                </li>
              ) : null}
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-fg">
                  <Mail className="size-4 text-brand" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 hover:text-fg">
                    <Phone className="size-4 text-brand" aria-hidden="true" />
                    {site.phone}
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={site.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg"
                >
                  <LinkedInIcon className="size-4 text-brand" />
                  {site.linkedinLabel}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg"
                >
                  <InstagramIcon className="size-4 text-brand" />
                  {site.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-fg"
                >
                  <FacebookIcon className="size-4 text-brand" />
                  {site.facebookLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-sm font-semibold text-fg">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted transition-colors hover:text-fg">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.legalName}. {t.footer.rights}
          </p>
          <p>enclavemark.in</p>
        </div>
      </div>
    </footer>
  );
}
