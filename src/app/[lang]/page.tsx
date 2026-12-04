import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import ContactBlock from "@/components/sheet/ContactBlock";
import CopyEmail from "@/components/sheet/CopyEmail";
import MissionPatch from "@/components/sheet/MissionPatch";
import MorphPatch from "@/components/sheet/MorphPatch";
import MissionSelector, { type Mission } from "@/components/sheet/MissionSelector";
import SiteFooter from "@/components/sheet/SiteFooter";
import SiteHeader from "@/components/sheet/SiteHeader";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { getPart, getProjects } from "@/data";
import { stack } from "@/data/stack";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { splitStatus, statusKind } from "@/lib/mission";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = getDictionary(lang);
  const projects = getProjects(lang);

  const usedIn = (technology: string) =>
    projects
      .filter((project) => project.technologies.includes(technology))
      .map((project) => ({ slug: project.slug, number: getPart(project.slug).number, title: project.title }));

  const unlinked = stack.some((group) => group.items.some((item) => usedIn(item.name).length === 0));

  const missions: Mission[] = projects.map((project) => {
    const part = getPart(project.slug);
    const status = splitStatus(part.status[lang]);
    return {
      slug: project.slug,
      designator: part.number,
      title: project.title,
      image: project.image ?? null,
      rule: part.rule[lang],
      statusLabel: status.label,
      statusKind: statusKind(project.slug),
      team: status.team,
      href: `/${lang}/projects/${project.slug}`,
      openLabel: t.parts.open,
    };
  });

  return (
    <>
      <JsonLd lang={lang} t={t} />
      <SiteHeader lang={lang} t={t} reference={`${t.ref.sheet} · José Zapata`} />

      <main id="contenido">
        <section className="launch" aria-labelledby="titulo">
          <div className="launch__field on-orange">
            <div className="launch__copy">
              <h1 id="titulo" className="display">
                <span className="display__name">
                  <span className="word">José</span> <span className="word">Zapata</span>
                </span>
                <span className="display__role rise" style={{ "--d": "620ms" } as React.CSSProperties}>
                  {t.title.role}
                </span>
              </h1>
              <p className="launch__summary rise" style={{ "--d": "700ms" } as React.CSSProperties}>
                {t.title.summary}
              </p>
              <dl aria-label={t.title.specCaption} className="manifest rise" style={{ "--d": "780ms" } as React.CSSProperties}>
                {t.title.spec.map(([label, value]) => (
                  <div key={label} className="manifest__row">
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="launch__actions rise" style={{ "--d": "860ms" } as React.CSSProperties}>
                <a href={siteConfig.resume[lang]} target="_blank" rel="noopener" className="action action--navy">
                  {t.nav.cv}
                </a>
                <CopyEmail email={siteConfig.email} labels={t.contact} />
              </div>
            </div>
          </div>
          <div className="launch__stage">
            <MissionSelector missions={missions} groupLabel={t.parts.heading} ruleLabel={t.parts.columns.rule} />
          </div>
        </section>

        <section className="objectives wrap" aria-labelledby="caracteristicas">
          <h2 id="caracteristicas" className="visually-hidden">
            {t.features.heading}
          </h2>
          <ul className="objectives__list">
            {t.features.items.map((feature) => (
              <li key={feature.title} className="objective">
                <h3 className="objective__title">{feature.title}</h3>
                <p className="objective__text">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="partes" className="missions wrap" data-section={t.parts.heading} aria-labelledby="partes-title">
          <h2 id="partes-title" className="section-title">
            {t.parts.heading}
          </h2>
          <p className="section-caption">{t.parts.caption}</p>
          <ol className="spreads">
            {projects.map((project, index) => {
              const part = getPart(project.slug);
              const status = splitStatus(part.status[lang]);
              return (
                <li key={project.slug} className={`spread ${index % 2 ? "spread--flip" : ""}`}>
                  <div className="spread__media">
                    <div className="spread__shot">
                      {project.image ? (
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="(max-width: 900px) 100vw, 800px"
                          className="spread__img"
                          quality={80}
                        />
                      ) : null}
                    </div>
                    <MorphPatch slug={project.slug} scope="spread" host=".spread">
<MissionPatch
                      slug={project.slug}
                      designator={part.number}
                      title={project.title}
                      size={128}
                      uid="spread"
                      className="spread__patch"
                    />
                    </MorphPatch>
                  </div>
                  <div className="spread__body">
                    <h3 className="spread__title">{project.title}</h3>
                    <p className="meta">
                      <span className="mono">{part.number}</span>
                      <span className={`chip chip--${statusKind(project.slug)}`}>{status.label}</span>
                      {status.team ? <span className="chip chip--team">{status.team}</span> : null}
                    </p>
                    <div className="placard">
                      <p className="placard__label">{t.parts.columns.rule}</p>
                      <p className="placard__rule">{part.rule[lang]}</p>
                    </div>
                    <p className="spread__stack">
                      <span className="visually-hidden">{t.parts.columns.stack}: </span>
                      {project.technologies.map((technology, i) => (
                        <span key={technology}>
                          {i > 0 ? " · " : ""}
                          <span className="nowrap">{technology}</span>
                        </span>
                      ))}
                    </p>
                    <Link
                      href={`/${lang}/projects/${project.slug}`}
                      className="text-link spread__link"
                      aria-label={`${t.parts.open} ${project.title}`}
                    >
                      {t.parts.open} <Arrow direction="right" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section id="stack" className="inventory wrap" data-section={t.stack.heading} aria-labelledby="stack-title">
          <h2 id="stack-title" className="section-title">
            {t.stack.heading}
          </h2>
          <p className="section-caption">
            {t.stack.caption} {projects.map((project) => `${getPart(project.slug).number} ${project.title}`).join(" · ")}
          </p>
          <div className="inventory__rows">
            {stack.map((group) => (
              <div key={group.category} className="inventory__row" role="group" aria-labelledby={`cat-${group.category}`}>
                <h3 id={`cat-${group.category}`} className="inventory__category">
                  {t.stack.categories[group.category]}
                </h3>
                <ul className="inventory__tags">
                  {group.items.map((item) => {
                    const refs = usedIn(item.name);
                    return (
                      <li key={item.name} className="stitch-tag">
                        <span className="stitch-tag__name">{item.name}</span>
                        {item.learning ? <span className="note"> ({t.stack.learning})</span> : null}
                        {refs.map((ref) => (
                          <Link key={ref.slug} href={`/${lang}/projects/${ref.slug}`} className="dot-chip">
                            <span className="dot" data-slug={ref.slug} aria-hidden="true" />
                            <span className="mono">{ref.number}</span>
                            <span className="visually-hidden"> {ref.title}</span>
                          </Link>
                        ))}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          {unlinked ? <p className="stack-note">{t.stack.noPart}</p> : null}
        </section>

        <ContactBlock lang={lang} t={t} heading={t.contact.heading} />
      </main>

      <SiteFooter t={t} />
    </>
  );
}
