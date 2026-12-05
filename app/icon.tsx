import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          background: "linear-gradient(135deg, #9F1239 0%, #0F172A 50%, #0369A1 100%)",
          color: "#FFFFFF",
          fontSize: "15px",
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        VE
      </div>
    ),
    { ...size }
  );
}
