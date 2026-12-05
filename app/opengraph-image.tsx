import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Venezuela Planificada en Revolución — Atlas Estratégico Dual: Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px",
          background: "linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 52%, #FFF1F2 100%)",
          color: "#0F172A",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "9999px",
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
              fontSize: "20px",
              fontWeight: 700,
              color: "#0369A1",
            }}
          >
            <span>ATLAS ESTRATÉGICO DUAL · 2025–2036</span>
          </div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              fontSize: "18px",
              fontWeight: 600,
              color: "#475569",
            }}
          >
            <span>PLANIFICACIÓN 2025–2036</span>
            <span>·</span>
            <span>DATOS VERIFICADOS</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#0F172A",
            }}
          >
            Venezuela Planificada en Revolución
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#334155",
              maxWidth: "980px",
            }}
          >
            Ley Orgánica del Plan de la Patria 7T (2025–2031) &amp; Plan Venezuela Renace (2026–2036)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "20px 24px",
              borderRadius: "18px",
              background: "#FFF1F2",
              border: "1px solid #FECDD3",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#9F1239" }}>PLAN DE LA PATRIA 7T</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#0F172A", marginTop: "6px" }}>
              7 Transformaciones · 15 Motores
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "20px 24px",
              borderRadius: "18px",
              background: "#F0F9FF",
              border: "1px solid #BAE6FD",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#0369A1" }}>VENEZUELA RENACE</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#0F172A", marginTop: "6px" }}>
              PIB USD 290,6 MMM (2036)
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "20px 24px",
              borderRadius: "18px",
              background: "#ECFDF5",
              border: "1px solid #A7F3D0",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#047857" }}>LABORATORIO 7×4</div>
            <div style={{ fontSize: "30px", fontWeight: 800, color: "#0F172A", marginTop: "6px" }}>
              28 Cruces · 7 Sinergias
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
