"use client";

import { useEffect, useState } from "react";

type CaseRailProps = {
  label: string;
  items: { id: string; number: string; title: string }[];
};

// Mission timeline: a vertical line with one tick node per phase. The current phase node fills orange.
export default function CaseRail({ label, items }: CaseRailProps) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!sections.length) return;

    const update = () => {
      const header = document.querySelector(".site-header");
      const line = (header?.getBoundingClientRect().bottom ?? 0) + window.innerHeight * 0.2;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section;
      }
      setActive(current.id);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav className="rail" aria-label={label}>
      <ol className="rail__list">
        {items.map((item) => (
          <li key={item.id} className="rail__item" data-active={item.id === active}>
            <a href={`#${item.id}`} aria-current={item.id === active ? "location" : undefined}>
              <span className="rail__node" aria-hidden="true" />
              <span className="rail__no mono">{item.number}</span>
              <span className="rail__title">{item.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
