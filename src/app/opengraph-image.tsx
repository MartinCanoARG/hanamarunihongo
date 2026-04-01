import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(180deg, #faf7f2 0%, #f4ede5 100%)",
          color: "#111111",
          overflow: "hidden",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at top right, rgba(188, 28, 39, 0.18), transparent 30%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 80,
            bottom: 80,
            width: 40,
            height: 260,
            borderRadius: 999,
            background: "linear-gradient(180deg, #231815, #3b2c27)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 110,
            width: 220,
            height: 220,
            borderRadius: 999,
            background:
              "radial-gradient(circle, rgba(244, 198, 205, 0.95), rgba(244, 198, 205, 0.72) 58%, rgba(255,255,255,0) 72%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "72px 90px 72px 320px",
            gap: 20,
          }}
        >
          <div
            style={{
              color: "#bc1c27",
              fontSize: 24,
              letterSpacing: "0.38em",
              textTransform: "uppercase",
            }}
          >
            Academia de idioma y cultura japonesa
          </div>
          <div style={{ fontSize: 78, lineHeight: 1.05 }}>Hanamaru Nihongo</div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.4,
              color: "#5b544d",
              maxWidth: 680,
              fontFamily: "sans-serif",
            }}
          >
            Japonés con una estética serena, enfoque humano y una experiencia de aprendizaje clara.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
