import { ImageResponse } from "next/og";
import { qaStats, siteConfig } from "@/data/site";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 75, background: "#f8f7f3", color: "#182b42", borderTop: "8px solid #254f7d" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28 }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: 58, height: 58, borderRadius: 12, background: "#254f7d", color: "#ffffff", fontWeight: 700 }}>VV</div>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1 }}>Building Quality Into</div>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1, color: "#254f7d" }}>Every Release.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 26, color: "#505e6d" }}>
          <div style={{ display: "flex", color: "#182b42" }}>{siteConfig.role} · {qaStats.platforms} production platforms tested</div>
          <div style={{ display: "flex" }}>Playwright · Selenium · API Testing · AI-Assisted Testing</div>
        </div>
      </div>
    ),
    size
  );
}
