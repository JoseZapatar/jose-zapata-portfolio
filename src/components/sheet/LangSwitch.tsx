"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { otherLocale, type Locale } from "@/i18n/config";

type LangSwitchProps = {
  lang: Locale;
  label: string;
  text: string;
};

export default function LangSwitch({ lang, label, text }: LangSwitchProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const target = otherLocale(lang);
  const href = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${target}`);

  return (
    <Link href={href} hrefLang={target} lang={target} aria-label={label} className="lang-switch">
      <span aria-hidden="true">{lang.toUpperCase()}</span>
      <span aria-hidden="true" className="lang-switch__sep">/</span>
      <span className="lang-switch__name">{text}</span>
      <span aria-hidden="true" className="lang-switch__code">
        {target.toUpperCase()}
      </span>
    </Link>
  );
}
