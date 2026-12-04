"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import MissionPatch from "@/components/sheet/MissionPatch";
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
      <main id="contenido" className="not-found">
        <section className="not-found__field on-orange">
          <div className="wrap not-found__inner">
            <MissionPatch slug="404" designator="404" title="Error" size={256} spin uid="nf" className="not-found__patch" />
            <div className="not-found__copy">
              <h1 className="display display--case">
                {t.notFound.heading}
                <span className="display__role">Error 404</span>
              </h1>
              <p className="prose">{t.notFound.text}</p>
              <div className="not-found__actions">
                <Link href={`/${lang}`} className="action action--navy">
                  {t.notFound.home}
                </Link>
                <Link href={`/${otherLocale(lang)}`} lang={otherLocale(lang)} className="text-link">
                  {t.notFound.other}
                </Link>
              </div>
            </div>
          </div>
        </section>
        <nav aria-labelledby="proyectos-title" className="wrap not-found__parts">
          <h2 id="proyectos-title" className="section-title section-title--small">
            {t.notFound.projects}
          </h2>
          <ul className="not-found__list">
            {(lang === "en" ? projectsEn : projectsEs).map((project) => {
              const part = parts[project.slug];
              return (
                <li key={project.slug} className="not-found__item">
                  <MissionPatch slug={project.slug} designator={part.number} title={project.title} size={56} uid="nf-list" />
                  <div>
                    <Link href={`/${lang}/projects/${project.slug}`} className="text-link not-found__link">
                      {project.title} <Arrow direction="right" />
                    </Link>
                    <p className="not-found__rule">
                      <span className="mono">{part.number}</span> {part.rule[lang]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>
      </main>
      <SiteFooter t={t} />
    </>
  );
}
