#!/usr/bin/env node
// Reproduces the site's derived images from the client's source files.
// Crops at native resolution (never upscales). Sample images, which show the
// skeleton's placeholder farmers, go to src/content-samples/images and never
// enter a production build.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const web = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repo = resolve(web, "..");
const workbook = join(repo, "docs", "OCEANIA WEBSITE SKELETON.xlsx");
const contentImages = join(web, "src", "content", "images");
const sampleImages = join(web, "src", "content-samples", "images");

const PACKSHOTS = ["halad-special", "waves", "bingorhiza", "sanjivani-n", "jadugar", "rustom", "nutrisac", "micron"];

// Testimonials sheet, image16.png: two rows of three result cards. Crops stay
// inside each photo, clear of the baked "Before"/"After" pills and the arrow.
const RESULT_IDS = ["soybean", "turmeric", "cotton", "sugarcane", "onion", "chili"];
const RESULT_ROW_TOPS = [94, 582];
const RESULT_COLUMNS = [
  { before: 24, after: 202 },
  { before: 378, after: 556 },
  { before: 734, after: 912 },
];

// Homepage sheet, image6.png: four video cards; crops exclude the duration badge.
const STORY_IDS = ["santosh-patil", "ramesh-jadhav", "aakash-more", "vilas-deshmukh"];
const STORY_LEFTS = [30, 373, 717, 1060];

const crops = [
  ...RESULT_IDS.flatMap((id, i) => {
    const top = RESULT_ROW_TOPS[Math.floor(i / 3)];
    const column = RESULT_COLUMNS[i % 3];
    return [
      ["image16.png", join(sampleImages, `sample-result-${id}-before.webp`), { left: column.before, top, width: 142, height: 106 }],
      ["image16.png", join(sampleImages, `sample-result-${id}-after.webp`), { left: column.after, top, width: 141, height: 106 }],
    ];
  }),
  ...STORY_IDS.map((id, i) => [
    "image6.png",
    join(sampleImages, `sample-story-${id}.webp`),
    { left: STORY_LEFTS[i], top: 24, width: 295, height: 166 },
  ]),
  // Client brand artwork (rights to be confirmed before launch).
  ["image15.png", join(contentImages, "campaign-halad-farmer.webp"), { left: 445, top: 90, width: 435, height: 620 }],
];

const temp = mkdtempSync(join(tmpdir(), "oceania-workbook-"));
try {
  execFileSync("unzip", ["-q", "-o", "-j", workbook, "xl/media/*", "-d", temp]);
  mkdirSync(sampleImages, { recursive: true });
  mkdirSync(join(contentImages, "products"), { recursive: true });

  for (const [source, output, box] of crops) {
    await sharp(join(temp, source)).extract(box).webp({ quality: 85 }).toFile(output);
    console.log(`${relative(web, output)}  ${box.width}x${box.height}`);
  }

  for (const key of PACKSHOTS) {
    copyFileSync(join(repo, "content-assets", `${key}.jpg`), join(contentImages, "products", `${key}.jpg`));
  }
  console.log(`copied ${PACKSHOTS.length} packshots from content-assets/`);

  await anatomyFigure(join(repo, "content-assets", "anatomy-farmer.png"), join(contentImages, "anatomy-farmer.webp"));
} finally {
  rmSync(temp, { recursive: true, force: true });
}

// The anatomy farmer (content-assets/anatomy-farmer.png, from the client's
// infographic, regenerated without its labels) came with a transparency
// checkerboard painted into its pixels. The checkerboard is light and
// neutral grey while every part of the farmer is warm-tinted, so the
// background is the light neutral pixels joined to the edge, plus any large
// patch of them trapped inside the outline (between an arm and the waist).
async function anatomyFigure(file, output) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const N = W * H;
  const checker = new Uint8Array(N);
  for (let p = 0; p < N; p++) {
    const r = data[p * 3], g = data[p * 3 + 1], b = data[p * 3 + 2];
    if (Math.min(r, g, b) >= 196 && Math.max(r, g, b) - Math.min(r, g, b) <= 9) checker[p] = 1;
  }
  const background = new Uint8Array(N);
  const neighbours = (p) => {
    const x = p % W, y = (p - x) / W;
    return [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1].filter((q) => q >= 0);
  };
  const seen = new Uint8Array(N);
  for (let start = 0; start < N; start++) {
    if (!checker[start] || seen[start]) continue;
    const patch = [start];
    seen[start] = 1;
    let touchesEdge = false;
    for (let i = 0; i < patch.length; i++) {
      const p = patch[i], x = p % W, y = (p - x) / W;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touchesEdge = true;
      for (const q of neighbours(p)) if (checker[q] && !seen[q]) { seen[q] = 1; patch.push(q); }
    }
    if (touchesEdge || patch.length >= 1500) for (const p of patch) background[p] = 1;
  }
  // Shed the one-pixel light fringe, then soften the edge a little.
  const solid = new Uint8Array(N);
  for (let p = 0; p < N; p++) solid[p] = !background[p] && neighbours(p).every((q) => !background[q]) ? 255 : 0;
  const alpha = await sharp(Buffer.from(solid), { raw: { width: W, height: H, channels: 1 } }).blur(0.6).extractChannel(0).raw().toBuffer();
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let p = 0; p < N; p++) if (solid[p]) { const x = p % W, y = (p - x) / W; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const rgba = Buffer.alloc(N * 4);
  for (let p = 0; p < N; p++) {
    rgba[p * 4] = data[p * 3];
    rgba[p * 4 + 1] = data[p * 3 + 1];
    rgba[p * 4 + 2] = data[p * 3 + 2];
    rgba[p * 4 + 3] = alpha[p];
  }
  const pad = 12;
  const box = { left: Math.max(0, x0 - pad), top: Math.max(0, y0 - pad) };
  box.width = Math.min(W, x1 + pad + 1) - box.left;
  box.height = Math.min(H, y1 + pad + 1) - box.top;
  await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).extract(box).webp({ quality: 88, alphaQuality: 90 }).toFile(output);
  console.log(`${relative(web, output)}  ${box.width}x${box.height}, background removed`);
}
