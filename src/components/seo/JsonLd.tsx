import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type JsonLdProps = {
  lang: Locale;
  t: Dictionary;
};

export default function JsonLd({ lang, t }: JsonLdProps) {
  const pageUrl = `${siteConfig.url}/${lang}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        url: siteConfig.url,
        email: `mailto:${siteConfig.email}`,
        jobTitle: t.title.role,
        description: t.meta.description,
        nationality: {
          "@type": "Country",
          name: "Nicaragua",
        },
        knowsAbout: [
          "ASP.NET Core",
          "FastAPI",
          "C#",
          "Python",
          "SQL Server",
          "PostgreSQL",
          "MongoDB",
          "REST APIs",
          "React",
          "Next.js",
          "Expo",
          "TypeScript",
        ],
        sameAs: [siteConfig.github, ...(siteConfig.linkedin ? [siteConfig.linkedin] : [])],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: ["es", "en"],
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile-page`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
