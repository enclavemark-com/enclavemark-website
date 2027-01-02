import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Bengali, Noto_Sans_Devanagari, Noto_Sans_Gujarati, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { getT } from "@/i18n";
import { localeMeta, locales } from "@/i18n/config";
import { site, whatsappLink } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Analytics } from "@/components/layout/Analytics";
import { themeScript } from "@/lib/theme";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});
// Script fonts are not preloaded: browsers only fetch them when Hindi/Assamese/Bengali/Gujarati text is on the page.
const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-deva",
  display: "swap",
  preload: false,
});
// Noto Sans Bengali also covers the Assamese letters (ৰ, ৱ).
const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-beng",
  display: "swap",
  preload: false,
});
const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gujr",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0b1016", // dark is the default; the theme script updates this for light mode
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { t } = await getT(params);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.home.title, template: `%s | ${site.name}` },
    description: t.meta.siteDescription,
    applicationName: site.name,
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale, t } = await getT(params);
  const p = (path: string) => `/${locale}${path}`;
  const whatsapp = whatsappLink(t.common.whatsappMessage);

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logo.png`,
    slogan: site.tagline,
    description: t.meta.siteDescription,
    email: site.email,
    sameAs: [site.linkedinUrl, site.instagramUrl, site.facebookUrl],
    areaServed: "IN",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: site.supportEmail,
      ...(site.phone ? { telephone: site.phone } : {}),
      availableLanguage: ["English", "Hindi", "Assamese", "Bengali", "Gujarati"],
    },
    ...(site.address ? { address: { "@type": "PostalAddress", streetAddress: site.address, addressCountry: "IN" } } : {}),
  };

  return (
    <html
      lang={localeMeta[locale].htmlLang}
      className={`${inter.variable} ${jakarta.variable} ${devanagari.variable} ${bengali.variable} ${gujarati.variable}`}
      // The theme script sets data-theme before React loads
      suppressHydrationWarning
    >
      <head>
        {/* Applies the saved theme before the first paint, so light mode never flashes dark */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-fg antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:text-on-brand"
        >
          {t.common.skipToContent}
        </a>
        <Header locale={locale} t={t} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
        {whatsapp ? <WhatsAppButton href={whatsapp} label={t.common.chatOnWhatsApp} /> : null}
        <CookieConsent
          text={t.cookie.text}
          accept={t.cookie.accept}
          decline={t.cookie.decline}
          policy={t.cookie.policy}
          policyHref={p("/privacy-policy")}
        />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
