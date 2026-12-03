import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { projectSlugs } from "@/data";
import { locales } from "@/i18n/config";

const lastModified = new Date("2026-12-03");

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = (path: string) => ({
    languages: Object.fromEntries(locales.map((lang) => [lang, `${siteConfig.url}/${lang}${path}`])),
  });

  return locales.flatMap((lang) => [
    {
      url: `${siteConfig.url}/${lang}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 1,
      alternates: alternates(""),
    },
    ...projectSlugs.map((slug) => ({
      url: `${siteConfig.url}/${lang}/projects/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: alternates(`/projects/${slug}`),
    })),
  ]);
}
