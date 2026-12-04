"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import SiteFooter from "@/components/sheet/SiteFooter";
import SiteHeader from "@/components/sheet/SiteHeader";
// Imported from the leaf modules so the large case-study details stay out of this client bundle.
import { parts } from "@/data/parts";
import { projects as projectsEn } from "@/data/projects.en";
import { projects as projectsEs } from "@/data/projects";
import { otherLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// not-found receives no params, so the language comes from the requested path.
export default function NotFound() {
  const pathname = usePathname() ?? "";
  const lang: Locale = pathname.startsWith("/en") ? "en" : "es";
  const t = getDictionary(lang);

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
            {t.notFound.other}
          </Link>
        </div>
        <nav aria-labelledby="proyectos-title" className="not-found__parts">
          <h2 id="proyectos-title" className="not-found__title">
            {t.notFound.projects}
          </h2>
          <table className="ruled parts-table parts-table--compact">
            <tbody>
              {(lang === "en" ? projectsEn : projectsEs).map((project) => {
                const part = parts[project.slug];
                return (
                  <tr key={project.slug} className="row-link">
                    <td className="mono">{part.number}</td>
                    <td>
                      <Link href={`/${lang}/projects/${project.slug}`} className="row-link__target">
                        {project.title} <Arrow direction="right" />
                      </Link>
                    </td>
                    <td>{part.rule[lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </nav>
      </main>
      <SiteFooter t={t} />
    </>
  );
}
