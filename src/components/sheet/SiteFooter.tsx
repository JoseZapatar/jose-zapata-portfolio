import type { Dictionary } from "@/i18n/dictionaries";

export default function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="sheet site-footer__inner">
        <span>{t.footer}</span>
        <span className="mono">JZ · 2026</span>
      </div>
    </footer>
  );
}
