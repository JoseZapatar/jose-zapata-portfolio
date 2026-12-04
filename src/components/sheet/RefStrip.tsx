"use client";

import { useEffect, useState } from "react";

type RefStripProps = {
  reference: string;
  sectionLabel: string;
};

type Current = { number: string; title: string } | null;

// Keeps the sheet reference and the section in view, like the running header of a printed datasheet.
export default function RefStrip({ reference, sectionLabel }: RefStripProps) {
  const [current, setCurrent] = useState<Current>(null);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;

    const update = () => {
      // Just below the sticky header, so the strip changes as a title reaches the top area.
      const line = (header?.getBoundingClientRect().bottom ?? 0) + window.innerHeight * 0.15;
      let active: HTMLElement | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) active = section;
      }
      // The last section may never reach the line; at the page bottom it is the current one.
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        active = sections[sections.length - 1];
      }
      setCurrent(
        active
          ? { number: active.dataset.sectionNumber ?? "", title: active.dataset.section ?? "" }
          : null,
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="ref-strip">
      <div className="sheet ref-strip__inner">
        <span className="ref-strip__ref">{reference}</span>
        <span className="ref-strip__section" aria-live="off" key={current?.number ?? "top"}>
          {current ? (
            <>
              <span className="visually-hidden">{sectionLabel} </span>
              <span className="ref-strip__no">{current.number}</span> {current.title}
            </>
          ) : null}
        </span>
      </div>
    </div>
  );
}
