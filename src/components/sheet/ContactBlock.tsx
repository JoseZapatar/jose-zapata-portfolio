import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

import CopyEmail from "./CopyEmail";

type ContactBlockProps = {
  lang: Locale;
  t: Dictionary;
  number: string;
  heading: string;
};

export default function ContactBlock({ lang, t, number, heading }: ContactBlockProps) {
  const rows = [
    {
      label: t.contact.github,
      value: siteConfig.github.replace("https://", ""),
      href: siteConfig.github,
    },
    ...(siteConfig.linkedin
      ? [
          {
            label: t.contact.linkedin,
            value: decodeURIComponent(siteConfig.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")),
            href: siteConfig.linkedin,
          },
        ]
      : []),
  ];

  return (
    <section id="contacto" className="block" data-section={heading} data-section-number={number} aria-labelledby="contacto-title">
      <h2 id="contacto-title" className="block__title">
        <span className="sec-no">{number}</span>
        {heading}
      </h2>
      <p className="block__caption">{t.contact.text}</p>
      <table className="spec contact-table">
        <tbody>
          <tr>
            <th scope="row">{t.contact.email}</th>
            <td>
              <a href={`mailto:${siteConfig.email}`} className="mono-link">
                {siteConfig.email.split("@")[0]}@<wbr />
                {siteConfig.email.split("@")[1]}
              </a>
            </td>
            <td className="spec__action">
              <CopyEmail email={siteConfig.email} labels={t.contact} />
            </td>
          </tr>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              <td>
                <a href={row.href} target="_blank" rel="noreferrer" className="mono-link">
                  {row.value}
                </a>
              </td>
              <td className="spec__action" />
            </tr>
          ))}
          <tr>
            <th scope="row">{t.contact.cv}</th>
            <td>{t.contact.cvMeta}</td>
            <td className="spec__action">
              <a href={siteConfig.resume[lang]} target="_blank" rel="noopener" className="action action--small">
                {t.nav.cv}
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
