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
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;

    const update = () => {
      const line = window.innerHeight * 0.3;
      let active: HTMLElement | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) active = section;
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
