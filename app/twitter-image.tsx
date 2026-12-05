import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt =
  "Venezuela Planificada en Revolución — Tarjeta de Metadatos: Plan de la Patria 7T (2025–2031) & Plan Venezuela Renace (2026–2036)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function TwitterImage() {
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
          background: "linear-gradient(135deg, #0B1120 0%, #172554 55%, #4C0519 100%)",
          color: "#F8FAFC",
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
              background: "rgba(30, 41, 59, 0.85)",
              border: "1px solid #334155",
              fontSize: "20px",
              fontWeight: 700,
              color: "#38BDF8",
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
              color: "#CBD5E1",
            }}
          >
            <span>ES / EN</span>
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
              color: "#FFFFFF",
            }}
          >
            Venezuela Planificada en Revolución
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              lineHeight: 1.35,
              color: "#CBD5E1",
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
              background: "rgba(159, 18, 57, 0.28)",
              border: "1px solid rgba(251, 113, 133, 0.45)",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#FDA4AF" }}>PLAN 7T</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#FFFFFF", marginTop: "6px" }}>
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
              background: "rgba(3, 105, 161, 0.28)",
              border: "1px solid rgba(56, 189, 248, 0.45)",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#7DD3FC" }}>VENEZUELA RENACE</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#FFFFFF", marginTop: "6px" }}>
              4 Pilares · 44 Iniciativas
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              padding: "20px 24px",
              borderRadius: "18px",
              background: "rgba(4, 120, 87, 0.28)",
              border: "1px solid rgba(52, 211, 153, 0.45)",
            }}
          >
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#6EE7B7" }}>INTEGRACIÓN</div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#FFFFFF", marginTop: "6px" }}>
              Matriz 7×4 · Documentos PDF
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
