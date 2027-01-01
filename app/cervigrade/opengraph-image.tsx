import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "CerviGrade. Clear screening decisions, made by clinicians. Under clinical validation.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFFFF", fontFamily: "system-ui, sans-serif", color: "#0F1F4D" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 840, padding: "72px 64px 64px 72px" }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>CerviGrade by Translyx</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.04, letterSpacing: -2.5 }}>Clear screening decisions, made by clinicians.</div>
          <div style={{ display: "flex", fontSize: 28, color: "#34426B" }}>Under clinical validation</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", width: 360 }}>
          <div style={{ display: "flex", flex: 2, background: "#0F1F4D" }} />
          <div style={{ display: "flex", flex: 1, background: "#489C00" }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
