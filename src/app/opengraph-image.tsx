import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Meghana N — Developer. Designer. Security enthusiast.";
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
            "radial-gradient(circle at 75% 35%, #292536 0%, #1C1928 48%, #111116 86%)",
          color: "#F5F3FA",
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
            color: "#B5B0C2",
          }}
        >
          <span>Hi, I&apos;m Meghana.</span>
          <span>Chennai, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 138,
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 0.9,
              color: "#F5F3FA",
            }}
          >
            MEGHANA
          </div>
          <div
            style={{
              fontSize: 34,
              fontStyle: "italic",
              color: "#A99BCB",
            }}
          >
            Developer. Designer. Security enthusiast.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "24px",
            fontSize: 20,
            color: "#B5B0C2",
            borderTop: "1px solid rgba(169,155,203,0.22)",
            paddingTop: "24px",
          }}
        >
          <span>Frontend Development</span>
          <span style={{ color: "#A99BCB" }}>/</span>
          <span>UI/UX Design</span>
          <span style={{ color: "#A99BCB" }}>/</span>
          <span>Application Security</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
