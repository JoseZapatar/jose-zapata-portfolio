import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import HeaderPatch from "@/components/sheet/HeaderPatch";
import CaseRail from "@/components/sheet/CaseRail";
import ContactBlock from "@/components/sheet/ContactBlock";
import MissionPatch from "@/components/sheet/MissionPatch";
import SiteFooter from "@/components/sheet/SiteFooter";
import SiteHeader from "@/components/sheet/SiteHeader";
import { siteConfig } from "@/config/site";
import { getDetail, getPart, getProject, getProjects, projectSlugs } from "@/data";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pngSize } from "@/lib/image-size";
import { splitStatus, statusKind } from "@/lib/mission";

// Some challenge tags in the source data are Spanish words rather than product names.
const tagsEn: Record<string, string> = {
  "Validaciones de negocio": "Business validation",
  Transacciones: "Transactions",
  "Historial de estados": "Status history",
  "Modelo relacional": "Relational model",
  Auditoría: "Auditing",
  Autorización: "Authorization",
  Notificaciones: "Notifications",
  Validaciones: "Validation",
  "Reglas de negocio": "Business rules",
  "Estados de pago": "Payment states",
};

export function generateStaticParams() {
  return locales.flatMap((lang) => projectSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const project = getProject(slug, lang);
  const t = getDictionary(lang);
  if (!project) return { title: t.meta.notFoundTitle, robots: { index: false, follow: false } };

  const title = `${project.title} — ${t.meta.caseSuffix}`;
  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/${lang}/projects/${slug}`,
      languages: { es: `/es/projects/${slug}`, en: `/en/projects/${slug}` },
    },
    openGraph: {
      type: "article",
      locale: siteConfig.openGraphLocale[lang],
      url: `/${lang}/projects/${slug}`,
      siteName: siteConfig.name,
      title,
      description: project.description,
    },
    twitter: { card: "summary_large_image", title, description: project.description },
  };
}

function repoLabel(url: string, base: string, teamRepo: string) {
  const owner = url.match(/github\.com\/([^/]+)/)?.[1];
  return owner && owner !== "JoseZapatar" ? `${base} (GitHub, ${teamRepo} ${owner})` : `${base} (GitHub)`;
}

// Lets long routes wrap only after a slash, never inside an identifier.
function routeWithBreaks(path: string) {
  return path.split("/").map((segment, index, all) => (
    <span key={index}>
      {segment}
      {index < all.length - 1 ? (
        <>
          /<wbr />
        </>
      ) : null}
    </span>
  ));
}

function tag(value: string, lang: Locale) {
  return lang === "en" ? (tagsEn[value] ?? value) : value;
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const project = getProject(slug, lang);
  const detail = getDetail(slug, lang);
  if (!project || !detail) notFound();

  const t = getDictionary(lang);
  const c = t.case;
  const part = getPart(slug);
  const all = getProjects(lang);
  const figures = detail.gallery.filter((item) => item.image !== project.image);
  const apiGroups = detail.apiEndpoints.filter((group) => group.endpoints.length);
  const entities = detail.databaseModel.entities;
  const chip = (
    <span className="mine-chip">
      {c.mineChip}
      <span className="visually-hidden"> {c.mine}</span>
    </span>
  );
  const challengesMine = detail.challenges.some((item) => item.mine);
  const apiMine = apiGroups.some((group) => group.endpoints.some((item) => item.mine));
  const entitiesMine = entities.some((item) => item.mine);

  // Sections only exist when their data does, so numbering is computed from what renders.
  const sections = [
    { id: "descripcion", title: c.sections.summary, show: true },
    { id: "reglas", title: c.sections.rules, show: detail.challenges.length > 0 },
    { id: "arquitectura", title: c.sections.architecture, show: detail.architecture.layers.length > 0 },
    { id: "api", title: c.sections.api, show: apiGroups.length > 0 },
    { id: "datos", title: c.sections.data, show: entities.length > 0 },
    { id: "decisiones", title: c.sections.decisions, show: detail.decisions.length > 0 },
    { id: "figuras", title: c.sections.figures, show: figures.length > 0 },
    { id: "aprendizajes", title: c.sections.lessons, show: detail.lessons.length > 0 },
  ].filter((section) => section.show);
  const number = (id: string) => String(sections.findIndex((section) => section.id === id) + 1);
  const heading = (id: string) => {
    const section = sections.find((item) => item.id === id)!;
    return {
      id,
      "data-section": section.title,
      "data-section-number": number(id),
      "aria-labelledby": `${id}-title`,
      className: "phase",
    };
  };
  const title = (id: string) => (
    <h2 id={`${id}-title`} className="section-title section-title--case">
      {sections.find((section) => section.id === id)!.title}
    </h2>
  );

  const hero = project.image ? pngSize(project.image) : null;
  const status = splitStatus(part.status[lang]);
  const links = [
    ...(project.demoUrl ? [{ label: c.liveDemo, href: project.demoUrl }] : []),
    { label: repoLabel(project.frontendUrl, project.frontendLabel ?? c.frontendCode, c.teamRepo), href: project.frontendUrl },
    { label: repoLabel(project.backendUrl, project.backendLabel ?? c.backendCode, c.teamRepo), href: project.backendUrl },
  ];

  return (
    <>
      <SiteHeader lang={lang} t={t} reference={`${part.number} · ${project.title}`} contactHref="#contacto" />

      <main id="contenido">
        <section className="mission-head on-orange" aria-labelledby="titulo">
          <div className="wrap mission-head__inner">
            <div className="mission-head__patch">
              <HeaderPatch slug={slug}>
                <MissionPatch
                  slug={slug}
                  designator={part.number}
                  title={project.title}
                  size={240}
                  spin
                  uid="head"
                  className="mission-head__svg"
                />
              </HeaderPatch>
            </div>
            <div className="mission-head__copy">
              <Link href={`/${lang}#partes`} className="back-link">
                <Arrow direction="left" /> {c.back}
              </Link>
              <h1 id="titulo" className="display display--case">
                {project.title}
                <span className="display__role">{project.subtitle}</span>
              </h1>
              <p className="mission-head__summary">{project.description}</p>
              <dl aria-label={c.facts} className="manifest mission-head__facts">
                <div className="manifest__row">
                  <dt>{c.part}</dt>
                  <dd>
                    <span className="mono">{part.number}</span>
                  </dd>
                </div>
                <div className="manifest__row">
                  <dt>{c.status}</dt>
                  <dd className="meta">
                    <span className={`chip chip--${statusKind(slug)}`}>{status.label}</span>
                    {status.team ? <span className="chip chip--team">{status.team}</span> : null}
                  </dd>
                </div>
                <div className="manifest__row">
                  <dt>{c.stack}</dt>
                  <dd>{project.technologies.join(" · ")}</dd>
                </div>
                <div className="manifest__row">
                  <dt>{c.code}</dt>
                  <dd>
                    <ul className="link-list">
                      {links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} target="_blank" rel="noreferrer" className="text-link out-link">
                            {link.label} <Arrow direction="out" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {project.image && hero ? (
          <figure className="hero-shot">
            <a
              href={project.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`${c.enlarge}: ${project.title}`}
              className="hero-shot__frame"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={hero.width}
                height={hero.height}
                sizes="100vw"
                loading="eager"
              />
            </a>
            <figcaption className="wrap hero-shot__caption">
              <span className="mono">{c.figure} 1</span> {project.imageCaption ?? project.title}
            </figcaption>
          </figure>
        ) : null}

        <div className="wrap case-grid">
          <CaseRail
            label={c.contents}
            items={sections.map((section) => ({ id: section.id, number: number(section.id), title: section.title }))}
          />

          <div className="case-body">
            <section {...heading("descripcion")}>
              {title("descripcion")}
              <dl className="trio">
                {project.role ? (
                  <div className="trio__row">
                    <dt>{c.role}</dt>
                    <dd>{project.role}</dd>
                  </div>
                ) : null}
                {(["problem", "decision", "result"] as const).map((key) => (
                  <div key={key} className="trio__row">
                    <dt>{c.trio[key]}</dt>
                    <dd>{project.narrative[key]}</dd>
                  </div>
                ))}
                <div className="trio__row">
                  <dt>{t.parts.columns.rule}</dt>
                  <dd>
                    <div className="placard">
                      <p className="placard__rule">{part.rule[lang]}</p>
                    </div>
                  </dd>
                </div>
              </dl>
              <p className="prose">{project.solution}</p>
            </section>

            {detail.challenges.length ? (
              <section {...heading("reglas")}>
                {title("reglas")}
                {challengesMine ? <p className="section-caption">{c.mineNote}</p> : null}
                <ol className="flightrules">
                  {detail.challenges.map((challenge, index) => (
                    <li key={challenge.title} className="placard flightrule" id={`regla-${index + 1}`}>
                      <div className="flightrule__head">
                        <h3 className="flightrule__title">
                          {challenge.title}
                          {challenge.mine ? chip : null}
                        </h3>
                        <a href={`#regla-${index + 1}`} className="flightrule__no mono">
                          {number("reglas")}.{index + 1}
                        </a>
                      </div>
                      <dl className="pairs">
                        <dt>{c.problem}</dt>
                        <dd>{challenge.problem}</dd>
                        <dt>{c.solution}</dt>
                        <dd>{challenge.solution}</dd>
                      </dl>
                      <p className="tags">{challenge.technologies.map((value) => tag(value, lang)).join(" · ")}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {detail.architecture.layers.length ? (
              <section {...heading("arquitectura")}>
                {title("arquitectura")}
                <p className="section-caption">{detail.architecture.description}</p>
                <div className="table-scroll" role="region" aria-label={c.sections.architecture} tabIndex={0}>
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">{c.layer}</th>
                        <th scope="col">{c.responsibility}</th>
                        <th scope="col">{c.technologies}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {detail.architecture.layers.map((layer) => (
                        <tr key={layer.name}>
                          <th scope="row">{layer.name}</th>
                          <td>{layer.responsibility}</td>
                          <td className="note">{layer.technologies.join(" · ")}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {apiGroups.length ? (
              <section {...heading("api")}>
                {title("api")}
                {apiMine ? <p className="section-caption">{c.mineNote}</p> : null}
                {apiGroups.map((group) => (
                  <div key={group.group} className="table-scroll" role="region" aria-label={group.group} tabIndex={0}>
                    <table className="data-table telemetry">
                      <caption>
                        <strong>{group.group}</strong> {group.description}
                      </caption>
                      <colgroup>
                        <col className="telemetry__col-method" />
                        <col className="telemetry__col-route" />
                        <col className="telemetry__col-access" />
                        <col />
                      </colgroup>
                      <thead>
                        <tr>
                          <th scope="col">{c.method}</th>
                          <th scope="col">{c.route}</th>
                          <th scope="col">{c.access}</th>
                          <th scope="col">{c.description}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.endpoints.map((endpoint) => (
                          <tr key={`${endpoint.method} ${endpoint.path}`}>
                            <td>
                              <span className="method mono" data-method={endpoint.method}>
                                {endpoint.method}
                              </span>
                            </td>
                            <td className="mono telemetry__path" translate="no">
                              {routeWithBreaks(endpoint.path)}
                              {endpoint.mine ? chip : null}
                            </td>
                            <td>{c.accessLabels[endpoint.access]}</td>
                            <td>{endpoint.description}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </section>
            ) : null}

            {entities.length ? (
              <section {...heading("datos")}>
                {title("datos")}
                <p className="section-caption">
                  {detail.databaseModel.description}
                  {entitiesMine ? ` ${c.mineNote}` : ""}
                </p>
                <div className="entities">
                  {entities.map((entity) => (
                    <article key={entity.name} className="entity">
                      <h3 className="entity__name" translate="no">
                        {entity.name}
                        {entity.mine ? chip : null}
                      </h3>
                      <p className="entity__desc">{entity.description}</p>
                      <ul className="entity__fields mono" translate="no">
                        {entity.fields.map((field, index) => (
                          <li key={field}>
                            {field}
                            {index === 0 ? <span className="entity__key"> PK</span> : null}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
                {detail.databaseModel.relationships.length ? (
                  <>
                    <h3 className="sub-title">{c.relationships}</h3>
                    <ul className="relations">
                      {detail.databaseModel.relationships.map((relation) => (
                        <li key={`${relation.from}-${relation.to}-${relation.label}`}>
                          <span className="mono" translate="no">
                            {relation.from}
                          </span>
                          <Arrow direction="right" />
                          <span className="relations__label">{relation.label}</span>
                          <Arrow direction="right" />
                          <span className="mono" translate="no">
                            <span className="visually-hidden">{c.relationTo} </span>
                            {relation.to}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </section>
            ) : null}

            {detail.decisions.length ? (
              <section {...heading("decisiones")}>
                {title("decisiones")}
                <ol className="log">
                  {detail.decisions.map((decision, index) => (
                    <li key={decision.question} className="log__item" id={`decision-${index + 1}`}>
                      <a href={`#decision-${index + 1}`} className="log__no mono">
                        {number("decisiones")}.{index + 1}
                      </a>
                      <div>
                        <h3 className="log__question">{decision.question}</h3>
                        <p className="prose">{decision.answer}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {figures.length ? (
              <section {...heading("figuras")}>
                {title("figuras")}
                <div className="gallery">
                  {figures.map((item, index) => {
                    const size = pngSize(item.image);
                    return (
                      <figure key={item.image} className="figure">
                        <a href={item.image} target="_blank" rel="noreferrer" aria-label={`${c.enlarge}: ${item.title}`}>
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={size.width}
                            height={size.height}
                            sizes="(max-width: 1100px) 100vw, 900px"
                          />
                        </a>
                        <figcaption>
                          <span className="mono">
                            {c.figure} {index + (project.image ? 2 : 1)}
                          </span>{" "}
                          <strong>{item.title}</strong> {item.description}
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              </section>
            ) : null}

            {detail.lessons.length ? (
              <section {...heading("aprendizajes")}>
                {title("aprendizajes")}
                <ol className="lessons">
                  {detail.lessons.map((lesson, index) => (
                    <li key={lesson} className="lesson" id={`aprendizaje-${index + 1}`}>
                      <a href={`#aprendizaje-${index + 1}`} className="lesson__no mono">
                        {number("aprendizajes")}.{index + 1}
                      </a>
                      <p className="prose">{lesson}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
          </div>
        </div>

        <nav
          id="todas-las-partes"
          className="wrap all-missions"
          aria-labelledby="partes-title"
          data-section={c.otherParts}
          data-section-number={String(sections.length + 1)}
        >
          <h2 id="partes-title" className="section-title section-title--small">
            {c.otherParts}
          </h2>
          <ul className="all-missions__list">
            {all.map((item) => {
              const itemPart = getPart(item.slug);
              const current = item.slug === slug;
              return (
                <li key={item.slug} className="all-missions__item" data-current={current}>
                  <MissionPatch slug={item.slug} designator={itemPart.number} title={item.title} size={80} uid="all" />
                  <div>
                    {current ? (
                      <p className="all-missions__name" aria-current="page">
                        {item.title} <span className="note">· {c.current}</span>
                      </p>
                    ) : (
                      <Link href={`/${lang}/projects/${item.slug}`} className="text-link all-missions__name">
                        {item.title} <Arrow direction="right" />
                      </Link>
                    )}
                    <p className="all-missions__rule">
                      <span className="mono">{itemPart.number}</span> {itemPart.rule[lang]}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <ContactBlock lang={lang} t={t} number={String(sections.length + 2)} heading={t.contact.heading} />
      </main>

      <SiteFooter t={t} />
    </>
  );
}
