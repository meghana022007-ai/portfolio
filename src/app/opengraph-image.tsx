import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Meghana N — Designed to feel. Built to work. Development · Design · Security";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 75% 35%, #23212D 0%, #18171F 48%, #101014 86%)",
          color: "#F3F0F7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#A5A1AF",
          }}
        >
          <span style={{ color: "#F3F0F7", fontWeight: 800 }}>
            MN<span style={{ color: "#B4A4D5" }}>.</span>
          </span>
          <span>Chennai, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.9,
              color: "#F3F0F7",
            }}
          >
            MEGHANA
          </div>
          <div
            style={{
              fontSize: 34,
              fontStyle: "italic",
              color: "#B4A4D5",
            }}
          >
            Designed to feel. Built to work.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#A5A1AF",
            borderTop: "1px solid rgba(180,164,213,0.18)",
            paddingTop: "24px",
          }}
        >
          <span>Development</span>
          <span style={{ color: "#B4A4D5" }}>&middot;</span>
          <span>Design</span>
          <span style={{ color: "#B4A4D5" }}>&middot;</span>
          <span>Security</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
