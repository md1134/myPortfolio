import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** The picture shown when a page is shared on LinkedIn, WhatsApp and similar. */
export function shareImage(title: string, subtitle: string) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        background: "#1b2027",
        color: "#edf0f2",
      }}
    >
      <div style={{ fontSize: title.length > 24 ? 66 : 88, lineHeight: 1.15 }}>{title}</div>
      <div style={{ fontSize: 36, color: "#72cdb4", marginTop: 24 }}>{subtitle}</div>
    </div>,
    ogSize,
  );
}
