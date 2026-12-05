import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "36px",
          background: "linear-gradient(135deg, #9F1239 0%, #0F172A 52%, #0369A1 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: "74px", fontWeight: 800, letterSpacing: "-0.03em" }}>VE</div>
        <div style={{ fontSize: "20px", fontWeight: 700, color: "#BAE6FD", marginTop: "4px" }}>
          7T · 2036
        </div>
      </div>
    ),
    { ...size }
  );
}
