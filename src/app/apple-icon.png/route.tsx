import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 180, height: 180 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f8f7f3"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 128,
            width: 128,
            borderRadius: "22%",
            border: "4px solid #254f7d",
            background: "#254f7d",
            color: "#ffffff",
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: -2
          }}
        >
          VV
        </div>
      </div>
    ),
    { ...size }
  );
}
