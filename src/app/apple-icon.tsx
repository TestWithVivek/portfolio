import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FDFBF6"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: 128,
            width: 128,
            borderRadius: "50%",
            border: "4px solid rgba(8,145,178,0.5)",
            background: "rgba(8,145,178,0.12)",
            color: "#0891B2",
            fontSize: 68,
            fontWeight: 700,
            fontFamily: "Georgia, serif"
          }}
        >
          V
        </div>
      </div>
    ),
    { ...size }
  );
}
