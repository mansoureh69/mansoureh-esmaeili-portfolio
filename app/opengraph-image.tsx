import { ImageResponse } from "next/og";
import { positioning } from "./data";

export const alt = `${positioning.name}, ${positioning.role}. ${positioning.heroHeadline}`;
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
        justifyContent: "space-between",
        padding: 72,
        background: "#F7F8FC",
        color: "#30283B",
      }}
    >
      <div
        style={{
          display: "flex",
          height: 14,
          width: "100%",
          borderRadius: 7,
          background: "linear-gradient(90deg, #CAEFD7, #F5BFD7, #ABC9E9)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 30, fontWeight: 700 }}>{positioning.name}</div>
        <div style={{ fontSize: 26, color: "#696575", marginTop: 8 }}>{positioning.role}</div>
        <div style={{ fontSize: 74, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05, marginTop: 36 }}>
          {positioning.heroHeadline}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 23, color: "#696575" }}>
        C# · .NET · ASP.NET Core · System Design · React · Next.js · AI Automation
      </div>
    </div>,
    size,
  );
}
