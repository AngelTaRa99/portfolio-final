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
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          background: "#0a0a0b",
          color: "#dc2626",
          fontSize: 96,
          fontWeight: 700,
          fontFamily: "monospace",
        }}
      >
        {">"}
        <div style={{ width: 48, height: 16, borderRadius: 8, background: "#ededed", marginTop: 40 }} />
      </div>
    ),
    size,
  );
}
