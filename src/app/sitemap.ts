import type { MetadataRoute } from "next";
import { languageAlternates, locales, routes } from "@/i18n/config";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((path) => {
    const languages = languageAlternates(path, site.url);
    return locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      alternates: { languages },
    }));
  });
}
