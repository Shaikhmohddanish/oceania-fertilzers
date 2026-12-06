import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const OG_SIZE = { width: 1200, height: 630 };

// The brand tokens in sRGB (the share-image renderer reads hex, not oklch).
const COLOR = {
  paper: "#f7f1df", // --color-paper
  packshot: "#fffeec", // --color-packshot
  ink: "#072311", // --color-ink
  ink2: "#223c28", // --color-ink-2
  accent: "#007131", // --color-accent
};

const font = (file: string) => readFileSync(path.join(process.cwd(), "assets", "og", file));

/** A JPEG data URI of a file in src/content/images, cropped to the picture side of the card. */
export async function picture(folder: "library" | "products", file: string, fit: "cover" | "contain"): Promise<string> {
  "use cache";
  const source = path.join(process.cwd(), "src", "content", "images", folder, file);
  const buffer = await sharp(source)
    .resize({ width: 480, height: OG_SIZE.height, fit, background: COLOR.packshot })
    .flatten({ background: COLOR.packshot })
    .jpeg({ quality: 82 })
    .toBuffer();
  return `data:image/jpeg;base64,${buffer.toString("base64")}`;
}

type Card = { title: string; sentence: string; image: string; label?: string };

/**
 * A page's share image: the wordmark, the page's title in Vollkorn and one
 * sentence on the paper, the picture down the right side.
 */
export function shareImage({ title, sentence, image, label }: Card) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: COLOR.paper, fontFamily: "Hanken Grotesk" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720, padding: "64px 56px 64px 72px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Vollkorn", fontSize: 40, color: COLOR.ink, letterSpacing: "0.04em" }}>OCEANIA</span>
            <span style={{ fontSize: 15, color: COLOR.ink2, letterSpacing: "0.42em", marginTop: 2 }}>FERTILIZERS</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {label && <span style={{ fontSize: 22, color: COLOR.accent, marginBottom: 14 }}>{label}</span>}
            <span style={{ fontFamily: "Vollkorn", fontSize: title.length > 40 ? 52 : 62, lineHeight: 1.08, color: COLOR.ink }}>{title}</span>
            <span style={{ fontSize: 26, lineHeight: 1.4, color: COLOR.ink2, marginTop: 22 }}>{sentence}</span>
          </div>
          <div style={{ display: "flex", width: 120, height: 6, background: COLOR.accent, borderRadius: 3 }} />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- the share-image renderer takes plain img */}
        <img src={image} width={480} height={OG_SIZE.height} alt="" style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Vollkorn", data: font("vollkorn-600.ttf"), weight: 600, style: "normal" },
        { name: "Hanken Grotesk", data: font("hanken-grotesk-500.ttf"), weight: 500, style: "normal" },
      ],
    },
  );
}
