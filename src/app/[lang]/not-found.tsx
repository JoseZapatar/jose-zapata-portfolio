"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import SiteHeader from "@/components/sheet/SiteHeader";
import { otherLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// not-found receives no params, so the language comes from the requested path.
export default function NotFound() {
  const pathname = usePathname() ?? "";
  const lang: Locale = pathname.startsWith("/en") ? "en" : "es";
  const t = getDictionary(lang);
  const other = getDictionary(otherLocale(lang));

  return (
    <>
      <SiteHeader lang={lang} t={t} reference={`${t.ref.sheet} · Error 404`} />
      <main id="contenido" className="sheet not-found">
        <h1 className="display display--case">
          {t.notFound.heading}
          <span className="display__role">Error 404</span>
        </h1>
        <p className="prose">{t.notFound.text}</p>
        <div className="not-found__actions">
          <Link href={`/${lang}`} className="action action--ink">
            {t.notFound.home}
          </Link>
          <Link href={`/${otherLocale(lang)}`} lang={otherLocale(lang)} className="out-link">
            {other.notFound.home}
          </Link>
        </div>
      </main>
    </>
  );
}
