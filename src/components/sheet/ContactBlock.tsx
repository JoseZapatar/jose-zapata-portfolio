import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

import CopyEmail from "./CopyEmail";

type ContactBlockProps = {
  lang: Locale;
  t: Dictionary;
  // Only case pages number their sections; the home does not.
  number?: string;
  heading: string;
};

// Closing orange field: the splashdown.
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
  const [user, host] = siteConfig.email.split("@");

  return (
    <section
      id="contacto"
      className="band on-orange"
      data-section={heading}
      data-section-number={number}
      aria-labelledby="contacto-title"
    >
      <div className="wrap band__inner">
        <div className="band__lead">
          <h2 id="contacto-title" className="section-title">
            {heading}
          </h2>
          <p className="band__text">{t.contact.text}</p>
          <p className="band__email">
            <a href={`mailto:${siteConfig.email}`} className="mono-link">
              {user}@<wbr />
              {host}
            </a>
          </p>
          <div className="band__actions">
            <CopyEmail email={siteConfig.email} labels={t.contact} />
          </div>
        </div>
        <dl className="manifest band__list">
          <div className="manifest__row">
            <dt>{t.contact.cv}</dt>
            <dd>
              <span>{t.contact.cvMeta}</span>
              <a href={siteConfig.resume[lang]} target="_blank" rel="noopener" className="action action--navy action--small">
                {t.nav.cv}
              </a>
            </dd>
          </div>
          {rows.map((row) => (
            <div key={row.label} className="manifest__row">
              <dt>{row.label}</dt>
              <dd>
                <a href={row.href} target="_blank" rel="noreferrer" className="mono-link">
                  {row.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
