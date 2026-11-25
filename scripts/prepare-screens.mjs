// Converts raw phone screenshots into web-ready WebP files in public/screens.
//
// - Crops the Android status bar (top) and the gesture bar (bottom)
// - Masks regions that contain personal data (photos, phone numbers)
// - Writes compressed WebP
//
// Usage: node scripts/prepare-screens.mjs [sourceDir]
// sourceDir defaults to the folder above the website (where the raw screenshots live).
// When the app team supplies new screenshots, update the SOURCES map and re-run.

import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const srcDir = path.resolve(process.argv[2] ?? "..");
const outDir = path.resolve("public/screens");
fs.mkdirSync(outDir, { recursive: true });

const TOP_CROP = 64; // status bar height on a 720x1600 capture
const BOTTOM_CROP = 40; // gesture bar
const BG = { r: 11, g: 16, b: 22 }; // app background, used to mask regions

/** @type {Record<string, {file: string, masks?: {left:number, top:number, width:number, height:number}[]}>} */
const SOURCES = {
  home: { file: "WhatsApp Image 2026-11-25 at 5.28.PM.jpeg" },
  "home-more": { file: "WhatsApp Image 2026-11-25 at 5.28.58 PM.jpeg" },
  visitors: { file: "WhatsApp Image 2026-11-25 at 5.28.576 PM.jpeg" },
  parking: { file: "WhatsApp Image 2026-11-25 at 5.28.577PM.jpeg" },
  services: {
    file: "WhatsApp Image 2026-11-25 at 5.28.57 PM.jpeg",
    // Thumbnails that show a business card (phone number) and a person's photo
    masks: [
      { left: 64, top: 532, width: 154, height: 154 },
      { left: 60, top: 1294, width: 160, height: 90 },
    ],
  },
  community: { file: "WhatsApp Image 2026-11-25 at 5.28.5 PM.jpeg" },
  amenity: { file: "WhatsApp Image 2026-11-25 at 5.28.58777 PM.jpeg" },
  payments: { file: "WhatsApp Image 2026-11-25 at 5.28.59 PM.jpeg" },
  expenses: { file: "WhatsApp Image 2026-11-25 at 5.28.60PM.jpeg" },
  "buy-sell": { file: "WhatsApp Image 2026-11-25 at 5.28.63 PM.jpeg" },
  requests: { file: "WhatsApp Image 2026-11-25 at 5.28.64 PM.jpeg" },
  complaint: { file: "WhatsApp Image 2026-11-25 at 5.28.89 PM.jpeg" },
};

function maskSvg(width, height) {
  // Rounded placeholder with a subtle "no image" glyph, matching the app's empty thumbnail
  const r = Math.min(20, height / 4);
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" rx="${r}" fill="rgb(${BG.r},${BG.g},${BG.b})"/>
      <g transform="translate(${width / 2 - 16} ${Math.min(height / 2 - 16, 40)})" fill="none" stroke="#3b4656" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="2" width="28" height="28" rx="5"/><circle cx="11" cy="11" r="3"/><path d="m30 21-6-6-14 14"/>
      </g>
    </svg>`,
  );
}

for (const [name, { file, masks = [] }] of Object.entries(SOURCES)) {
  const input = path.join(srcDir, file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${name}: ${input} not found`);
    continue;
  }
  const meta = await sharp(input).metadata();
  const composites = masks.map((m) => ({ input: maskSvg(m.width, m.height), left: m.left, top: m.top }));
  const masked = await sharp(input).composite(composites).toBuffer();
  await sharp(masked)
    .extract({ left: 0, top: TOP_CROP, width: meta.width, height: meta.height - TOP_CROP - BOTTOM_CROP })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, `${name}.webp`));
  console.log(`✓ ${name}.webp`);
}
