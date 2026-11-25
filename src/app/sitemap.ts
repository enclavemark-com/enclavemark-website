import type { MetadataRoute } from "next";
import { localeMeta, locales, routes } from "@/i18n/config";
import { site } from "@/lib/site";

const LEGAL = new Set(["/privacy-policy", "/terms", "/refund-policy", "/data-deletion", "/partner-terms", "/advertising-policy"]);

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : LEGAL.has(path) ? 0.3 : 0.8,
      alternates: {
        languages: Object.fromEntries([
          ...locales.map((l) => [localeMeta[l].htmlLang, `${site.url}/${l}${path}`]),
          ["x-default", `${site.url}/en${path}`],
        ]),
      },
    })),
  );
}
