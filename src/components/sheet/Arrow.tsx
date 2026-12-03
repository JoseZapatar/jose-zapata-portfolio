type ArrowProps = {
  direction: "left" | "out";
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
      {direction === "left" ? (
        <path d="M13 7H2M6.5 2.5 2 7l4.5 4.5" />
      ) : (
        <path d="M4 10 11 3M5 3h6v6" />
      )}
    </svg>
  );
}
