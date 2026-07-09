import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FDFBF6",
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
            borderRadius: "50%",
            border: "2px solid rgba(8,145,178,0.5)",
            background: "rgba(8,145,178,0.12)",
            color: "#0891B2",
            fontSize: 26,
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
