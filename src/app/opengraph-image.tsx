import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = siteConfig.name;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #003568 0%, #001d3d 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 240 240">
            <circle cx="120" cy="120" r="118" fill="#00aeef" />
            <path
              d="M 58 158 C 58 108, 66 84, 85 84 C 103 84, 108 112, 120 128 C 132 112, 137 84, 155 84 C 174 84, 182 108, 182 158"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="176" cy="62" r="10" fill="#FFC600" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 44, fontWeight: 800, color: "#ffffff" }}>IMswimming</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#6acff6", letterSpacing: 4 }}>
              BY COACH MARY
            </div>
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 56, fontSize: 40, fontWeight: 700, color: "#ffffff", maxWidth: 920 }}>
          Swim lessons Dubai families actually trust.
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 24, color: "#a9e4fa" }}>
          Oud Metha, Dubai · Baby & Me · Private · Semi-Private · Group
        </div>
      </div>
    ),
    { ...size }
  );
}
