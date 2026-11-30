import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.roles.join(", ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
      <div style={{ fontSize: 88 }}>{site.name}</div>
      <div style={{ fontSize: 36, color: "#72cdb4", marginTop: 24 }}>{site.roles.join(", ")}</div>
    </div>,
    size,
  );
}
