import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Makora. Book a local content creator.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens (docs/01-discovery/brand-assets/tokens): forest, cream, champagne.
const forest = "#24493b";
const cream = "#fbf8f2";
const champagne = "#c9b27c";

export default async function Image() {
  const lora = await readFile(join(process.cwd(), "src/assets/fonts/Lora-Medium.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: forest,
          color: cream,
          padding: 80,
          fontFamily: "Lora",
        }}
      >
        <div style={{ fontSize: 44, color: champagne }}>Makora</div>
        <div style={{ fontSize: 88, lineHeight: 1.1, display: "flex", flexDirection: "column" }}>
          <span>Book a local</span>
          <span>content creator.</span>
        </div>
        <div style={{ fontSize: 32, color: cream, opacity: 0.85 }}>
          Shoot it, film it, or learn how. Near you, tonight.
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Lora", data: lora, weight: 500, style: "normal" }] },
  );
}
