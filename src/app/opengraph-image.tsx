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
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background:
            "radial-gradient(circle at 15% 20%, #ccfbf1 0%, #f8fafc 36%), radial-gradient(circle at 90% 75%, #dbeafe 0%, #f8fafc 42%)",
          color: "#0f172a",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 5, fontWeight: 700 }}>
          ZENITH FARMSTEADS
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Premium Agri-Land</span>
          <span>Investment Opportunities</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 30, color: "#334155" }}>
          Buchenalli | Hallikhed | Zaheerabad Growth Corridor
        </div>
      </div>
    ),
    size,
  );
}
