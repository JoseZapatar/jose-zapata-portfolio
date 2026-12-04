"use client";

import { useEffect, useState } from "react";

type RefStripProps = {
  reference: string;
  sectionLabel: string;
};

type Current = { number: string; title: string } | null;

// Countdown tape: tick marks, a fill that follows scroll progress (CSS scroll timeline, static elsewhere)
// and the section currently in view.
export default function RefStrip({ reference, sectionLabel }: RefStripProps) {
  const [current, setCurrent] = useState<Current>(null);

  useEffect(() => {
    const header = document.querySelector(".site-header");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    if (!sections.length) return;

    const update = () => {
      // Just below the sticky header, so the tape changes as a title reaches the top area.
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
    <div className="tape">
      <div className="tape__ticks" aria-hidden="true" />
      <div className="tape__fill" aria-hidden="true" />
      <div className="wrap tape__inner">
        <span className="tape__ref">{reference}</span>
        <span className="tape__section" aria-live="off" key={current?.title ?? "top"}>
          {current ? (
            <>
              <span className="visually-hidden">{sectionLabel} </span>
              {current.number ? <span className="tape__no">{current.number}</span> : null}
              {current.title}
            </>
          ) : null}
        </span>
      </div>
    </div>
  );
}
