import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Meghana N — Frontend Developer & CS Undergraduate";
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
            "radial-gradient(circle at 75% 35%, #6E0A12 0%, #240407 42%, #050304 82%)",
          color: "#EDE6DF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#A69B93",
          }}
        >
          <span>Meghana N</span>
          <span>Chennai, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.9,
              color: "#EDE6DF",
            }}
          >
            MEGHANA
          </div>
          <div
            style={{
              fontSize: 32,
              fontStyle: "italic",
              color: "#EDE6DF",
              opacity: 0.9,
            }}
          >
            Design with intent. Develop with precision. Build with security.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: 20,
            color: "#A69B93",
            borderTop: "1px solid rgba(237,230,223,0.16)",
            paddingTop: "24px",
          }}
        >
          <span>Computer Science Undergraduate</span>
          <span style={{ color: "#B3202C" }}>/</span>
          <span>Frontend Developer</span>
          <span style={{ color: "#B3202C" }}>/</span>
          <span>UI/UX Enthusiast</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
