import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap: 10,
          paddingBottom: 42,
          background: "#030304",
          borderRadius: 40,
          border: "3px solid rgba(255,255,255,0.14)",
        }}
      >
        <div style={{ width: 20, height: 68, borderRadius: 6, background: "#f4f4f2" }} />
        <div style={{ width: 20, height: 46, borderRadius: 6, background: "rgba(244,244,242,0.5)" }} />
        <div
          style={{
            width: 20,
            height: 96,
            borderRadius: 6,
            background: "linear-gradient(to top, #f97316, #ec4899, #8b5cf6, #4f46e5)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
