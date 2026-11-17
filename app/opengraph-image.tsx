import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Delningsbilden som syns när någon delar en länk till sidan (Facebook, LinkedIn, sms m.m.)
export const dynamic = "force-static";
export const alt = "LuLo – Hemsidor som ger små företag fler kunder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const font = await readFile(join(process.cwd(), "assets/fonts/BricolageGrotesque-Bold.ttf"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #1E4D42 0%, #0E2722 100%)",
          color: "#FFFFFF",
          fontFamily: "Bricolage",
        }}
      >
        <div style={{ display: "flex", fontSize: 44, letterSpacing: "-0.02em" }}>
          Lu<span style={{ color: "#9FD8C4" }}>Lo</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          <span>Hemsidor som ger små</span>
          <span>
            företag&nbsp;<span style={{ color: "#9FD8C4" }}>fler kunder.</span>
          </span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.75)" }}>
          Webbstudio i Göteborg
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Bricolage", data: font, weight: 700, style: "normal" }] },
  );
}
