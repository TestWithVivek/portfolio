import { ImageResponse } from "next/og";

export const dynamic = "force-static";
const size = { width: 64, height: 64 };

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
          background: "#f8f7f3",
          borderRadius: 16
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 46,
            width: 46,
            borderRadius: "22%",
            border: "2px solid #254f7d",
            background: "#254f7d",
            color: "#ffffff",
            fontSize: 26,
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
