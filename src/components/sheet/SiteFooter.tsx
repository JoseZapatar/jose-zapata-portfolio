import type { Dictionary } from "@/i18n/dictionaries";

import MissionPatch from "./MissionPatch";

export default function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <MissionPatch slug="jz" size={40} />
        <span>{t.footer}</span>
        <span>{t.updated}</span>
      </div>
    </footer>
  );
}
