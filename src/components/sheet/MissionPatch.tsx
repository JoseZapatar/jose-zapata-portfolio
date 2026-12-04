// Authored embroidered mission patch. Pure SVG, no hooks, so it renders on the server and in client trees.

const NAVY = "#14213D";
const ORANGE = "#FF4F00";
const GOLD = "#C9A227";
const CREAM = "#F1F1EE";

type Scheme = { ring: string; field: string; thread: string; motif: string; text: string };

// Each patch has its own field / thread combination so the four read apart at 48px.
const schemes: Record<string, Scheme> = {
  haven: { ring: ORANGE, field: NAVY, thread: GOLD, motif: CREAM, text: CREAM },
  lumora: { ring: NAVY, field: ORANGE, thread: CREAM, motif: NAVY, text: NAVY },
  viajespro: { ring: NAVY, field: CREAM, thread: ORANGE, motif: NAVY, text: NAVY },
  "pet-adopt": { ring: NAVY, field: GOLD, thread: CREAM, motif: NAVY, text: NAVY },
  "404": { ring: NAVY, field: ORANGE, thread: CREAM, motif: NAVY, text: NAVY },
  jz: { ring: NAVY, field: ORANGE, thread: CREAM, motif: NAVY, text: NAVY },
};

type MissionPatchProps = {
  slug: string;
  designator?: string;
  title?: string;
  size?: number;
  // Rotates the ring lettering slowly. Used on the front patch only.
  spin?: boolean;
  // Needed when several patches of the same slug are on a page: the textPath id derives from slug + uid.
  uid?: string;
  // Set only when the patch stands alone and carries meaning; otherwise it is decorative.
  label?: string;
  className?: string;
};

function Motif({ slug, s }: { slug: string; s: Scheme }) {
  const common = { fill: "none", stroke: s.motif, strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  switch (slug) {
    case "viajespro":
      return (
        <g {...common}>
          <path d="M56 122H144" />
          <path d="M62 112Q100 46 138 112" strokeDasharray="1 7" stroke={s.thread} strokeWidth={4} />
          <circle cx="62" cy="112" r="3.5" fill={s.motif} />
          <path d="M129 98 139 113 123 110Z" fill={s.thread} stroke={s.thread} strokeWidth={2} />
        </g>
      );
    case "pet-adopt":
      return (
        <g {...common}>
          <path d="M100 100c-13 0-24 12-24 23 0 8 7 10 14 8 6-2 10-2 20 0 7 2 14 0 14-8 0-11-11-23-24-23Z" />
          <circle cx="73" cy="94" r="6.5" />
          <circle cx="90" cy="80" r="6.5" />
          <circle cx="110" cy="80" r="6.5" />
          <circle cx="127" cy="94" r="6.5" />
        </g>
      );
    case "lumora":
      return (
        <g {...common}>
          <path d="M89 64h22v25h25v22h-25v25H89v-25H64V89h25Z" />
          <path d="M52 101h30l8-16 12 34 8-18h38" stroke={s.thread} strokeWidth={4} />
        </g>
      );
    case "haven":
      return (
        <g {...common}>
          <path d="M76 130V106l24-17 24 17v24Z" />
          <path d="M94 130v-14h12v14" />
          <ellipse cx="100" cy="76" rx="40" ry="11" transform="rotate(-14 100 76)" stroke={s.thread} />
          <circle cx="137" cy="68" r="3.5" fill={s.thread} stroke="none" />
        </g>
      );
    case "404":
      return (
        <text
          x="100"
          y="114"
          textAnchor="middle"
          fill={s.motif}
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 46, fontVariationSettings: '"wdth" 130' }}
        >
          404
        </text>
      );
    default:
      return (
        <text
          x="100"
          y="118"
          textAnchor="middle"
          fill={s.motif}
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 50, fontVariationSettings: '"wdth" 130' }}
        >
          JZ
        </text>
      );
  }
}

export default function MissionPatch({
  slug,
  designator,
  title,
  size = 120,
  spin = false,
  uid = "",
  label,
  className,
}: MissionPatchProps) {
  const s = schemes[slug] ?? schemes.jz;
  const pathId = `patch-${slug}-${uid || size}`;
  const withText = size >= 64 && (title || designator);
  const unit = [title?.toUpperCase(), designator].filter(Boolean).join(" · ");
  const repeats = Math.max(1, Math.round(412 / ((unit.length + 3) * 7.6)));
  const ringText = Array.from({ length: repeats }, () => `${unit} · `).join("");

  return (
    <svg
      className={["patch", spin ? "patch--spin" : "", className ?? ""].filter(Boolean).join(" ")}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <pattern id={`twill-${pathId}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" stroke={s.thread} strokeWidth="1.4" opacity="0.16" />
        </pattern>
        <path id={pathId} d="M100 100m-67 0a67 67 0 1 1 134 0a67 67 0 1 1-134 0" />
      </defs>
      <circle cx="100" cy="100" r="98" fill={s.ring} />
      <circle cx="100" cy="100" r="90" fill="none" stroke={s.thread} strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="84" fill={s.field} />
      <circle cx="100" cy="100" r="84" fill={`url(#twill-${pathId})`} />
      {withText ? (
        <>
          <circle cx="100" cy="100" r="56" fill="none" stroke={s.thread} strokeWidth="1.5" opacity="0.8" />
          <g className="patch__ring-text">
            <text
              fill={s.text}
              style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, fontVariationSettings: '"wdth" 112' }}
            >
              <textPath href={`#${pathId}`} startOffset="0" textLength="412" lengthAdjust="spacing">
                {ringText}
              </textPath>
            </text>
          </g>
        </>
      ) : null}
      <g transform={withText ? undefined : "translate(100 100) scale(1.28) translate(-100 -100)"}>
        <Motif slug={slug} s={s} />
      </g>
    </svg>
  );
}
