type ArrowProps = {
  direction: "left" | "right" | "out";
};

// One stroke weight for every arrow on the sheet.
export default function Arrow({ direction }: ArrowProps) {
  return (
    <svg
      className="arrow"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      {direction === "left" || direction === "right" ? (
        // right is the left arrow mirrored, the same authored glyph
        <path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" transform={direction === "right" ? "translate(14 0) scale(-1 1)" : undefined} />
      ) : (
        <path d="M4 10 11 3M5 3h6v6" />
      )}
    </svg>
  );
}
