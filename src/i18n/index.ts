import "server-only";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import en, { type Dictionary } from "./dictionaries/en";
import hi from "./dictionaries/hi";
import assamese from "./dictionaries/as";
import bn from "./dictionaries/bn";
import { isLocale, localeMeta, locales, type Locale } from "./config";
import { site } from "@/lib/site";

const dictionaries: Record<Locale, Dictionary> = { en, hi, as: assamese, bn };

/** Resolve the locale from route params and return the dictionary. 404s on unknown locales. */
export async function getT(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return { locale, t: dictionaries[locale] };
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Standard per-page metadata with canonical URL, hreflang alternates and Open Graph. */
export function pageMetadata(
  locale: Locale,
  meta: { title: string; description: string },
  path: string,
  options: { absoluteTitle?: boolean } = {},
): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].htmlLang] = `/${l}${path}`;
  languages["x-default"] = `/en${path}`;
  // Set explicitly on every page: a page-level openGraph object replaces the layout's,
  // so an inherited image would be lost. 1200x630 suits WhatsApp, Facebook and X previews.
  const image = { url: "/og-image.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

  return {
    title: options.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: `/${locale}${path}`, languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: localeMeta[locale].og,
      url: `/${locale}${path}`,
      title: options.absoluteTitle ? meta.title : `${meta.title} | ${site.name}`,
      description: meta.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: options.absoluteTitle ? meta.title : `${meta.title} | ${site.name}`,
      description: meta.description,
      images: [image.url],
    },
  };
}
