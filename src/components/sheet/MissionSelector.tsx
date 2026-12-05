"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import Arrow from "./Arrow";
import MissionPatch from "./MissionPatch";
import MorphPatch from "./MorphPatch";

export type Mission = {
  slug: string;
  designator: string;
  title: string;
  image: string | null;
  rule: string;
  statusLabel: string;
  statusKind: "live" | "hackathon";
  team: string | null;
  href: string;
  openLabel: string;
};

type MissionSelectorProps = {
  missions: Mission[];
  groupLabel: string;
  ruleLabel: string;
};

const spring = { type: "spring", stiffness: 220, damping: 18 } as const;

// The first mission is the default and the only one that needs no JavaScript to show.
export default function MissionSelector({ missions, groupLabel, ruleLabel }: MissionSelectorProps) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const transition = reduced ? { duration: 0 } : spring;

  function onKeyDown(event: KeyboardEvent) {
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + missions.length) % missions.length;
    setActive(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className="selector">
      <div className="selector__row" role="radiogroup" aria-label={groupLabel} onKeyDown={onKeyDown}>
        {missions.map((mission, index) => {
          const front = index === active;
          return (
            <div key={mission.slug} role="none" className="selector__slot" style={{ "--i": index } as React.CSSProperties}>
              <motion.button
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                role="radio"
                aria-checked={front}
                aria-label={`${mission.designator} ${mission.title}`}
                tabIndex={front ? 0 : -1}
                className="selector__patch"
                onClick={() => setActive(index)}
                initial={false}
                animate={{ rotateY: front ? 0 : 70, scale: front ? 1 : 0.78, opacity: front ? 1 : 0.75 }}
                whileHover={front ? undefined : { rotateY: 24, opacity: 1 }}
                transition={transition}
                style={{ transformPerspective: 640 }}
              >
                <MissionPatch slug={mission.slug} designator={mission.designator} title={mission.title} size={88} uid="sel" />
              </motion.button>
              <span className="selector__designator mono" aria-hidden="true" data-front={front}>
                {mission.designator}
              </span>
            </div>
          );
        })}
      </div>

      <div className="selector__stage">
        {missions.map((mission, index) => {
          const front = index === active;
          return (
            <motion.article
              key={mission.slug}
              className="cover"
              aria-label={mission.title}
              aria-hidden={front ? undefined : true}
              inert={!front}
              initial={false}
              animate={
                front
                  ? { opacity: 1, scale: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }
                  : { opacity: 0, scale: 0.94, y: 16, clipPath: "inset(6% 8% 6% 8%)" }
              }
              transition={transition}
              style={{ pointerEvents: front ? "auto" : "none" }}
            >
              <div className="cover__shot">
                {mission.image ? (
                  <Image
                    src={mission.image}
                    alt=""
                    fill
                    sizes="(max-width: 900px) 100vw, 640px"
                    loading="eager"
                    className="cover__img"
                  />
                ) : null}
                <MorphPatch slug={mission.slug} scope="cover" host=".cover">
                  <MissionPatch
                    slug={mission.slug}
                    designator={mission.designator}
                    title={mission.title}
                    size={120}
                    spin={front}
                    uid="cover"
                    className="cover__patch"
                  />
                </MorphPatch>
              </div>
              <div className="cover__body">
                <p className="cover__title">{mission.title}</p>
                <p className="meta">
                  <span className="mono">{mission.designator}</span>
                  <span className={`chip chip--${mission.statusKind}`}>{mission.statusLabel}</span>
                  {mission.team ? <span className="chip chip--team">{mission.team}</span> : null}
                </p>
                <div className="placard placard--cover">
                  <p className="placard__label">{ruleLabel}</p>
                  <p className="placard__rule">{mission.rule}</p>
                </div>
                <Link href={mission.href} className="text-link" aria-label={`${mission.openLabel} ${mission.title}`}>
                  {mission.openLabel} <Arrow direction="right" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
