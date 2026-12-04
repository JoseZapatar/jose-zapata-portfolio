import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import ContactBlock from "@/components/sheet/ContactBlock";
import SiteFooter from "@/components/sheet/SiteFooter";
import SiteHeader from "@/components/sheet/SiteHeader";
import { siteConfig } from "@/config/site";
import { getDetail, getPart, getProject, getProjects, projectSlugs } from "@/data";
import { hasLocale, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pngSize } from "@/lib/image-size";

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
      className: "block",
    };
  };
  const title = (id: string) => (
    <h2 id={`${id}-title`} className="block__title">
      <span className="sec-no">{number(id)}</span>
      {sections.find((section) => section.id === id)!.title}
    </h2>
  );

  const hero = project.image ? pngSize(project.image) : null;
  const links = [
    ...(project.demoUrl ? [{ label: c.liveDemo, href: project.demoUrl }] : []),
    { label: repoLabel(project.frontendUrl, project.frontendLabel ?? c.frontendCode, c.teamRepo), href: project.frontendUrl },
    { label: repoLabel(project.backendUrl, project.backendLabel ?? c.backendCode, c.teamRepo), href: project.backendUrl },
  ];

  return (
    <>
      <SiteHeader lang={lang} t={t} reference={`${part.number} · ${project.title}`} contactHref="#contacto" />

      <main id="contenido" className="sheet">
        <Link href={`/${lang}#partes`} className="back-link">
          <Arrow direction="left" /> {c.back}
        </Link>

        <section className="title-block title-block--case" aria-labelledby="titulo">
          <div className="title-block__name">
            <h1 id="titulo" className="display display--case">
              {project.title}
              <span className="display__role">{project.subtitle}</span>
            </h1>
            <p className="title-block__summary">{project.description}</p>
          </div>
          <table className="spec title-block__spec">
            <caption className="visually-hidden">{c.facts}</caption>
            <tbody>
              <tr>
                <th scope="row">{c.part}</th>
                <td className="mono">{part.number}</td>
              </tr>
              <tr>
                <th scope="row">{c.status}</th>
                <td>{part.status[lang]}</td>
              </tr>
              <tr>
                <th scope="row">{c.stack}</th>
                <td>{project.technologies.join(" · ")}</td>
              </tr>
              <tr>
                <th scope="row">{c.code}</th>
                <td>
                  <ul className="link-list">
                    {links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noreferrer" className="out-link">
                          {link.label}{" "}
                          <Arrow direction="out" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <nav className="contents" aria-labelledby="contenido-title">
          <h2 id="contenido-title" className="contents__title">
            {c.contents}
          </h2>
          <ol className="contents__list">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>
                  <span className="mono">{number(section.id)}</span> {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {project.image && hero ? (
          <figure className="figure figure--lead">
            <a href={project.image} target="_blank" rel="noreferrer" aria-label={`${c.enlarge}: ${project.title}`}>
              <Image
                src={project.image}
                alt={project.title}
                width={hero.width}
                height={hero.height}
                sizes="(max-width: 1280px) 100vw, 1200px"
                priority
              />
            </a>
            <figcaption>
              <span className="mono">{c.figure} 1</span> {project.imageCaption ?? project.title}
            </figcaption>
          </figure>
        ) : null}

        <section {...heading("descripcion")}>
          {title("descripcion")}
          <table className="ruled trio">
            <tbody>
              {project.role ? (
                <tr>
                  <th scope="row">{c.role}</th>
                  <td>{project.role}</td>
                </tr>
              ) : null}
              {(["problem", "decision", "result"] as const).map((key) => (
                <tr key={key}>
                  <th scope="row">{c.trio[key]}</th>
                  <td>{project.narrative[key]}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">{t.parts.columns.rule}</th>
                <td className="trio__rule">{part.rule[lang]}</td>
              </tr>
            </tbody>
          </table>
          <p className="prose">{project.solution}</p>
        </section>

        {detail.challenges.length ? (
          <section {...heading("reglas")}>
            {title("reglas")}
            {challengesMine ? <p className="block__caption">{c.mineNote}</p> : null}
            <ol className="entries">
              {detail.challenges.map((challenge, index) => (
                <li key={challenge.title} className="entry" id={`regla-${index + 1}`}>
                  <a href={`#regla-${index + 1}`} className="entry__no mono">
                    {number("reglas")}.{index + 1}
                  </a>
                  <div className="entry__body">
                    <h3 className="entry__title">
                      {challenge.title}
                      {challenge.mine ? chip : null}
                    </h3>
                    <dl className="entry__pairs">
                      <dt>{c.problem}</dt>
                      <dd>{challenge.problem}</dd>
                      <dt>{c.solution}</dt>
                      <dd>{challenge.solution}</dd>
                    </dl>
                    <p className="tags">{challenge.technologies.map((value) => tag(value, lang)).join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {detail.architecture.layers.length ? (
          <section {...heading("arquitectura")}>
            {title("arquitectura")}
            <p className="block__caption">{detail.architecture.description}</p>
            <table className="ruled">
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
                    <th scope="row" data-label={c.layer}>
                      {layer.name}
                    </th>
                    <td data-label={c.responsibility}>{layer.responsibility}</td>
                    <td data-label={c.technologies} className="note">
                      {layer.technologies.join(" · ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : null}

        {apiGroups.length ? (
          <section {...heading("api")}>
            {title("api")}
            {apiMine ? <p className="block__caption">{c.mineNote}</p> : null}
            {apiGroups.map((group) => (
              <table key={group.group} className="ruled api-table">
                <caption>
                  <strong>{group.group}</strong> {group.description}
                </caption>
                <colgroup>
                  <col className="api-table__col-method" />
                  <col className="api-table__col-route" />
                  <col className="api-table__col-access" />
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
                      <td data-label={c.method} className="mono api-table__method">
                        {endpoint.method}
                      </td>
                      <td data-label={c.route} className="mono api-table__path" translate="no">
                        {routeWithBreaks(endpoint.path)}
                        {endpoint.mine ? chip : null}
                      </td>
                      <td data-label={c.access}>{c.accessLabels[endpoint.access]}</td>
                      <td data-label={c.description}>{endpoint.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </section>
        ) : null}

        {entities.length ? (
          <section {...heading("datos")}>
            {title("datos")}
            <p className="block__caption">
              {detail.databaseModel.description}
              {entitiesMine ? ` ${c.mineNote}` : ""}
            </p>
            <div className="entities">
              {entities.map((entity) => (
                <table key={entity.name} className="ruled entity">
                  <caption>
                    <span className="mono" translate="no">
                      {entity.name}
                      {entity.mine ? chip : null}
                    </span>
                    <span className="entity__desc">{entity.description}</span>
                  </caption>
                  <tbody>
                    {entity.fields.map((field, index) => (
                      <tr key={field}>
                        <td className="mono" translate="no">
                          {field}
                          {index === 0 ? <span className="entity__key"> PK</span> : null}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ))}
            </div>
            {detail.databaseModel.relationships.length ? (
              <>
                <h3 className="sub-title">{c.relationships}</h3>
                <ul className="relations">
                  {detail.databaseModel.relationships.map((relation) => (
                    <li key={`${relation.from}-${relation.to}-${relation.label}`}>
                      <span className="mono" translate="no">
                        {relation.from} <Arrow direction="right" /> <span className="visually-hidden">{c.relationTo} </span>
                        {relation.to}
                      </span>
                      <span>{relation.label}</span>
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
            <ol className="entries">
              {detail.decisions.map((decision, index) => (
                <li key={decision.question} className="entry" id={`decision-${index + 1}`}>
                  <a href={`#decision-${index + 1}`} className="entry__no mono">
                    {number("decisiones")}.{index + 1}
                  </a>
                  <div className="entry__body">
                    <h3 className="entry__title">{decision.question}</h3>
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
            <div className="figures">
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
                        sizes="(max-width: 1024px) 100vw, 600px"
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
            <ol className="entries entries--compact">
              {detail.lessons.map((lesson, index) => (
                <li key={lesson} className="entry" id={`aprendizaje-${index + 1}`}>
                  <a href={`#aprendizaje-${index + 1}`} className="entry__no mono">
                    {number("aprendizajes")}.{index + 1}
                  </a>
                  <p className="prose entry__body">{lesson}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <nav
          id="todas-las-partes"
          className="block"
          aria-labelledby="partes-title"
          data-section={c.otherParts}
          data-section-number={String(sections.length + 1)}
        >
          <h2 id="partes-title" className="block__title">
            <span className="sec-no">{sections.length + 1}</span>
            {c.otherParts}
          </h2>
          <table className="ruled parts-table parts-table--compact">
            <tbody>
              {all.map((item) => {
                const itemPart = getPart(item.slug);
                const current = item.slug === slug;
                return (
                  <tr key={item.slug} className={current ? "is-current" : "row-link"}>
                    <td className="mono">{itemPart.number}</td>
                    <td>
                      {current ? (
                        <span aria-current="page">
                          {item.title} <span className="note">· {c.current}</span>
                        </span>
                      ) : (
                        <Link href={`/${lang}/projects/${item.slug}`} className="row-link__target">
                          {item.title} <Arrow direction="right" />
                        </Link>
                      )}
                    </td>
                    <td>{itemPart.rule[lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </nav>

        <ContactBlock lang={lang} t={t} number={String(sections.length + 2)} heading={t.contact.heading} />
      </main>

      <SiteFooter t={t} />
    </>
  );
}
