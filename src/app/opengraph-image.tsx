import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.tagline}`;
export const size = { width: 1200, height: 630 };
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
          padding: "72px 80px",
          background: "#0a0a0b",
          color: "#ededed",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#94a3b8" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#dc2626" }} />
          {profile.brand.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#dc2626" }}>$ whoami</div>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 40, lineHeight: 1.3, maxWidth: 1000 }}>{profile.tagline}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>
          {profile.role} · {profile.location}
        </div>
      </div>
    ),
    size,
  );
}
