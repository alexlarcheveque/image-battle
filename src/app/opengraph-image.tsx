import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site-config";

export const alt = siteConfig.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 0% 0%, rgba(124, 58, 237, 0.45), transparent 60%), radial-gradient(ellipse 80% 60% at 100% 100%, rgba(6, 182, 212, 0.35), transparent 60%)",
          color: "white",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 30,
            opacity: 0.85,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 48,
              height: 48,
              borderRadius: 12,
              background:
                "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            S
          </div>
          {siteConfig.name}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: "-0.04em",
            marginTop: 44,
            maxWidth: 1000,
          }}
        >
          {siteConfig.tagline}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 28,
            marginTop: 28,
            opacity: 0.7,
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          Auth · Payments · Database · Email · Blog · Analytics — wired up and waiting.
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 48,
          }}
        >
          {["One-time license", "Lifetime updates", "MIT-licensed"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 18,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(255, 255, 255, 0.15)",
                background: "rgba(255, 255, 255, 0.03)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
