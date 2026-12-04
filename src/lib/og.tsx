import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

type SheetCardProps = {
  reference: string;
  title: string;
  subtitle: string;
  rows: [string, string][];
};

const NAVY = "#14213D";
const ORANGE = "#FF4F00";
const PAPER = "#F1F1EE";

// Social card for the mission programme: orange field on the left with the name and title in navy,
// paper on the right with the designator inside a stitched patch ring.
export function sheetCard({ reference, title, subtitle, rows }: SheetCardProps) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "sans-serif", background: PAPER, color: NAVY }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 780,
            height: "100%",
            background: ORANGE,
            padding: "56px 56px 48px",
          }}
        >
          <div style={{ fontSize: 28, fontWeight: 700 }}>José Zapata</div>
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>{title}</div>
            <div style={{ fontSize: 34, marginTop: 20, lineHeight: 1.25 }}>{subtitle}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", borderTop: `3px solid ${NAVY}` }}>
            {rows.map(([label, value]) => (
              <div key={label} style={{ display: "flex", borderBottom: `1px solid ${NAVY}`, padding: "10px 0", fontSize: 24 }}>
                <span style={{ width: 220, fontWeight: 700 }}>{label}</span>
                <span style={{ flex: 1 }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            flexGrow: 1,
            gap: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 260,
              height: 260,
              borderRadius: 130,
              background: NAVY,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 230,
                height: 230,
                borderRadius: 115,
                border: `4px dashed ${ORANGE}`,
                color: PAPER,
                fontSize: 84,
                fontWeight: 800,
              }}
            >
              JZ
            </div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 700, textAlign: "center", padding: "0 24px" }}>{reference}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
