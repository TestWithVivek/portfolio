import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#FDFBF6",
          position: "relative"
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            height: 420,
            width: 420,
            borderRadius: "50%",
            background: "rgba(8,145,178,0.1)",
            display: "flex"
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -100,
            height: 380,
            width: 380,
            borderRadius: "50%",
            background: "rgba(180,83,9,0.07)",
            display: "flex"
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: 56,
              width: 56,
              borderRadius: "50%",
              border: "2px solid rgba(8,145,178,0.45)",
              background: "rgba(8,145,178,0.1)",
              color: "#0891B2",
              fontSize: 28,
              fontWeight: 700
            }}
          >
            V
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#6b6558", letterSpacing: 2 }}>
            VIVEK VARDHAN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 68, fontWeight: 700, color: "#1c1917", lineHeight: 1.15 }}>
            <div style={{ display: "flex" }}>QA Engineer &amp;</div>
            <div style={{ display: "flex" }}>Test Automation Specialist</div>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#6b6558", maxWidth: 820 }}>
            Playwright · Selenium · API Testing · CI/CD-driven release quality
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["QA Automation Engineer", "Playwright", "Selenium", "Mentor"].map((badge) => (
            <div
              key={badge}
              style={{
                display: "flex",
                padding: "10px 20px",
                borderRadius: 999,
                border: "1px solid rgba(8,145,178,0.3)",
                background: "rgba(8,145,178,0.06)",
                color: "#0E7490",
                fontSize: 20
              }}
            >
              {badge}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

export const alt = siteConfig.title;
