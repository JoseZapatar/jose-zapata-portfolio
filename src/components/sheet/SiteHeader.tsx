import Link from "next/link";

import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

import LangSwitch from "./LangSwitch";
import MissionPatch from "./MissionPatch";
import RefStrip from "./RefStrip";
import ThemeToggle from "./ThemeToggle";

type SiteHeaderProps = {
  lang: Locale;
  t: Dictionary;
  reference: string;
  // Case pages carry their own contact block, so the nav link stays on the page.
  contactHref?: string;
};

export default function SiteHeader({ lang, t, reference, contactHref }: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <div className="wrap site-header__inner">
          <Link href={`/${lang}`} className="site-header__name" aria-label={t.nav.home}>
            <MissionPatch slug="jz" size={32} />
            <span>José Zapata</span>
          </Link>
          <nav aria-label={lang === "es" ? "Principal" : "Main"} className="site-header__nav">
            <Link href={`/${lang}#partes`}>{t.nav.parts}</Link>
            <Link href={`/${lang}#stack`}>{t.nav.stack}</Link>
            <Link href={contactHref ?? `/${lang}#contacto`}>{t.nav.contact}</Link>
            <LangSwitch lang={lang} label={t.nav.switchLabel} text={t.nav.switchTo} />
            <ThemeToggle toDark={t.nav.themeToDark} toLight={t.nav.themeToLight} />
          </nav>
          <a href={siteConfig.resume[lang]} target="_blank" rel="noopener" className="action action--small site-header__cv">
            {t.nav.cv}
          </a>
        </div>
      </div>
      <RefStrip reference={reference} sectionLabel={t.ref.section} />
    </header>
  );
}
