import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Arrow from "@/components/sheet/Arrow";
import ContactBlock from "@/components/sheet/ContactBlock";
import SiteFooter from "@/components/sheet/SiteFooter";
import SiteHeader from "@/components/sheet/SiteHeader";
import JsonLd from "@/components/seo/JsonLd";
import { getPart, getProjects } from "@/data";
import { stack } from "@/data/stack";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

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

  return (
    <>
      <JsonLd lang={lang} t={t} />
      <SiteHeader lang={lang} t={t} reference={`${t.ref.sheet} · José Zapata`} />

      <main id="contenido" className="sheet">
        <section className="title-block" aria-labelledby="titulo">
          <div className="title-block__name">
            <h1 id="titulo" className="display">
              José Zapata
              <span className="display__role">{t.title.role}</span>
            </h1>
            <p className="title-block__summary">{t.title.summary}</p>
          </div>
          <table className="spec title-block__spec">
            <caption className="visually-hidden">{t.title.specCaption}</caption>
            <tbody>
              {t.title.spec.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="features" aria-labelledby="caracteristicas">
          <h2 id="caracteristicas" className="visually-hidden">
            {t.features.heading}
          </h2>
          {t.features.items.map((feature) => (
            <div key={feature.title} className="features__cell">
              <h3 className="features__title">{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </section>

        <section
          id="partes"
          className="block"
          data-section={t.parts.heading}
          data-section-number="1"
          aria-labelledby="partes-title"
        >
          <h2 id="partes-title" className="block__title">
            <span className="sec-no">1</span>
            {t.parts.heading}
          </h2>
          <p className="block__caption">{t.parts.caption}</p>
          <table className="ruled parts-table">
            <thead>
              <tr>
                <th scope="col">{t.parts.columns.part}</th>
                <th scope="col">{t.parts.columns.project}</th>
                <th scope="col">{t.parts.columns.rule}</th>
                <th scope="col">{t.parts.columns.stack}</th>
                <th scope="col">{t.parts.columns.status}</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => {
                const part = getPart(project.slug);
                return (
                  <tr key={project.slug} className="row-link">
                    <td data-label={t.parts.columns.part} className="mono">
                      {part.number}
                    </td>
                    <td data-label={t.parts.columns.project}>
                      <div className="parts-table__project">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt=""
                            width={128}
                            height={80}
                            sizes="128px"
                            className="parts-table__thumb"
                          />
                        ) : null}
                        <Link
                          href={`/${lang}/projects/${project.slug}`}
                          className="row-link__target"
                          aria-label={`${t.parts.open} ${project.title}`}
                        >
                          {project.title}
                          {" "}
                          <Arrow direction="right" />
                        </Link>
                      </div>
                    </td>
                    <td data-label={t.parts.columns.rule}>{part.rule[lang]}</td>
                    <td data-label={t.parts.columns.stack} className="parts-table__stack">
                      {project.technologies.map((technology, index) => (
                        <span key={technology}>
                          {index > 0 ? " · " : ""}
                          <span className="nowrap">{technology}</span>
                        </span>
                      ))}
                    </td>
                    <td data-label={t.parts.columns.status}>{part.status[lang]}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        <section
          id="stack"
          className="block"
          data-section={t.stack.heading}
          data-section-number="2"
          aria-labelledby="stack-title"
        >
          <h2 id="stack-title" className="block__title">
            <span className="sec-no">2</span>
            {t.stack.heading}
          </h2>
          <p className="block__caption">
            {t.stack.caption} {projects.map((project) => `${getPart(project.slug).number} ${project.title}`).join(" · ")}
          </p>
          <table className="ruled stack-table">
            <thead>
              <tr>
                <th scope="col">{t.stack.columns.category}</th>
                <th scope="col">{t.stack.columns.technology}</th>
              </tr>
            </thead>
            <tbody>
              {stack.map((group) => (
                <tr key={group.category}>
                  <th scope="row">{t.stack.categories[group.category]}</th>
                  <td>
                    <ul className="stack-list">
                      {group.items.map((item) => {
                        const parts = usedIn(item.name);
                        return (
                          <li key={item.name}>
                            <span className="stack-list__name">{item.name}</span>
                            {item.learning ? <span className="note"> ({t.stack.learning})</span> : null}
                            {parts.map((part) => (
                              <span key={part.slug} className="stack-list__ref">
                                {part.number}
                                <span className="visually-hidden"> {part.title}</span>
                              </span>
                            ))}
                          </li>
                        );
                      })}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {unlinked ? <p className="stack-note">{t.stack.noPart}</p> : null}
        </section>

        <ContactBlock lang={lang} t={t} number="3" heading={t.contact.heading} />
      </main>

      <SiteFooter t={t} />
    </>
  );
}
