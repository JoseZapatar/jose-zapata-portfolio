import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

type SheetCardProps = {
  reference: string;
  title: string;
  subtitle: string;
  rows: [string, string][];
};

// Social card drawn as the top of a datasheet: ink header, title block and a short spec table.
export function sheetCard({ reference, title, subtitle, rows }: SheetCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#f6f6f2",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#111111",
            color: "#f6f6f2",
            padding: "22px 56px",
            fontSize: 26,
          }}
        >
          <span>José Zapata</span>
          <span>{reference}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", padding: "56px 56px 0", flexGrow: 1 }}>
          <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 36, marginTop: 18, color: "#3b3b38" }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", margin: "0 56px 56px", borderTop: "6px solid #111111" }}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              style={{ display: "flex", borderBottom: "1px solid #111111", padding: "14px 0", fontSize: 26 }}
            >
              <span style={{ width: 260, color: "#5a5a55" }}>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
