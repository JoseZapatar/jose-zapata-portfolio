import type { Dictionary } from "@/i18n/dictionaries";

export default function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="sheet site-footer__inner">
        <span>{t.footer}</span>
        <span>{t.updated}</span>
      </div>
    </footer>
  );
}
