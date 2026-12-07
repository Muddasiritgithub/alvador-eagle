import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo";

// Generates the social-share preview image (1200×630) at build time.
// Shown when the site is shared on WhatsApp, LinkedIn, X, Slack, etc.

export const alt = siteConfig.title;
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
          padding: 72,
          // The OG renderer needs the solid colour and the gradients as separate properties.
          backgroundColor: "#F04A2C",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, #1FA55B 0%, transparent 40%), radial-gradient(circle at 15% 20%, #2F7FE8 0%, transparent 45%), radial-gradient(circle at 70% 90%, #FFC94D 0%, transparent 40%)",
          color: "#0F1424",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 36, fontWeight: 700, color: "white" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#0F1424",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Swept-wing mark drawn as SVG (text symbols would need an extra font download) */}
            <svg width="36" height="36" viewBox="0 0 32 32">
              <path d="M5 21 L16 9 L27 21 L21.5 18.5 L16 24 L10.5 18.5 Z" fill="white" />
            </svg>
          </div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, maxWidth: 950 }}>
            Build, launch and grow your business online
          </div>
          <div style={{ fontSize: 30, marginTop: 24, color: "rgba(15,20,36,0.75)" }}>
            Websites · Apps · Games · SEO · Ads · Design
          </div>
        </div>
      </div>
    ),
    size
  );
}
