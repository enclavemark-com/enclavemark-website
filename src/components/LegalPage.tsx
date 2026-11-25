import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FileText, Languages } from "lucide-react";
import { getT, pageMetadata } from "@/i18n";
import { site } from "@/lib/site";
import { legal, type LegalKey } from "@/content/legal";

const TOKENS: Record<string, () => string> = {
  email: () => site.email,
  supportEmail: () => site.supportEmail,
  grievanceEmail: () => site.grievanceEmail,
  legalName: () => site.legalName,
  site: () => site.url.replace(/^https?:\/\//, ""),
  address: () => (site.address ? `, ${site.address}` : ""),
};

function fillTokens(text: string) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (TOKENS[key] ? TOKENS[key]() : match));
}

/** Renders [text](href) links and **bold** inside legal copy. Internal links get the locale prefix. */
function rich(text: string, locale: string): ReactNode[] {
  return fillTokens(text)
    .split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part, i) => {
      const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        const [, label, href] = link;
        return href.startsWith("/") ? (
          <Link key={i} href={`/${locale}${href}`}>
            {label}
          </Link>
        ) : (
          <a key={i} href={href}>
            {label}
          </a>
        );
      }
      const bold = part.match(/^\*\*([^*]+)\*\*$/);
      if (bold) return <strong key={i}>{bold[1]}</strong>;
      return part;
    });
}

export async function legalMetadata(params: Promise<{ locale: string }>, key: LegalKey, path: string): Promise<Metadata> {
  const { locale, t } = await getT(params);
  const title = t.legalTitles[key];
  return pageMetadata(locale, { title, description: `${title}: ${site.name}, ${site.tagline}.` }, path);
}

export async function LegalPage({ params, docKey }: { params: Promise<{ locale: string }>; docKey: LegalKey }) {
  const { locale, t } = await getT(params);
  const doc = legal[docKey];
  const others = (Object.keys(t.legalTitles) as LegalKey[]).filter((k) => k !== docKey);
  const paths: Record<LegalKey, string> = {
    privacy: "/privacy-policy",
    terms: "/terms",
    refund: "/refund-policy",
    deletion: "/data-deletion",
    partnerTerms: "/partner-terms",
    adPolicy: "/advertising-policy",
  };

  return (
    <>
      <section className="glow border-b border-line/60">
        <div className="container-x max-w-4xl py-14 sm:py-16">
          <p className="eyebrow">
            <FileText className="size-4" aria-hidden="true" />
            {t.footer.legal}
          </p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{t.legalTitles[docKey]}</h1>
          <p className="mt-4 text-sm text-muted">
            {t.common.lastUpdated}: {site.legalUpdated}
          </p>
          {locale !== "en" ? (
            <p className="mt-5 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm text-fg/90">
              <Languages className="size-4 text-brand" aria-hidden="true" />
              {t.common.legalEnglishOnly}
            </p>
          ) : null}
        </div>
      </section>

      <div className="container-x grid max-w-6xl gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_15rem]">
        <article lang="en" className="prose-legal max-w-3xl">
          {doc.intro.map((para, i) => (
            <p key={i}>{rich(para, locale)}</p>
          ))}
          {doc.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((para, i) => (
                <p key={i}>{rich(para, locale)}</p>
              ))}
              {section.list ? (
                <ul>
                  {section.list.map((item, i) => (
                    <li key={i}>{rich(item, locale)}</li>
                  ))}
                </ul>
              ) : null}
              {section.after?.map((para, i) => (
                <p key={i} className="mt-3">
                  {rich(para, locale)}
                </p>
              ))}
            </section>
          ))}
        </article>

        <aside className="lg:pt-10">
          <nav aria-label={t.footer.legal} className="rounded-2xl border border-line bg-surface p-5 lg:sticky lg:top-28">
            <p className="text-sm font-semibold text-fg">{t.footer.legal}</p>
            <ul className="mt-3 space-y-2 text-sm">
              {others.map((k) => (
                <li key={k}>
                  <Link href={`/${locale}${paths[k]}`} className="text-muted hover:text-fg">
                    {t.legalTitles[k]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </>
  );
}
