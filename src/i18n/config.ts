export const locales = ["en", "hi", "as", "bn", "gu"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeMeta: Record<Locale, { label: string; english: string; htmlLang: string; og: string }> = {
  en: { label: "English", english: "English", htmlLang: "en-IN", og: "en_IN" },
  hi: { label: "हिन्दी", english: "Hindi", htmlLang: "hi-IN", og: "hi_IN" },
  as: { label: "অসমীয়া", english: "Assamese", htmlLang: "as-IN", og: "as_IN" },
  bn: { label: "বাংলা", english: "Bengali", htmlLang: "bn-IN", og: "bn_IN" },
  gu: { label: "ગુજરાતી", english: "Gujarati", htmlLang: "gu-IN", og: "gu_IN" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function languageAlternates(path: string, origin = ""): Record<string, string> {
  return Object.fromEntries([
    ...locales.map((locale) => [localeMeta[locale].htmlLang, `${origin}/${locale}${path}`]),
    ["x-default", `${origin}/${defaultLocale}${path}`],
  ]);
}

/** Every public page path (without locale prefix). Used for the sitemap and hreflang links. */
export const routes = [
  "",
  "/features",
  "/who-its-for",
  "/how-it-works",
  "/pricing",
  "/contact",
  "/about",
  "/services",
  "/partner-with-us",
  "/advertise-with-us",
  "/download",
  "/support",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
  "/data-deletion",
  "/partner-terms",
  "/advertising-policy",
] as const;
export type RoutePath = (typeof routes)[number];
