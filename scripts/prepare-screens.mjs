// Converts raw phone screenshots into web-ready WebP files in public/screens.
//
// - Crops the Android status bar (top) and the gesture bar (bottom)
// - Resizes to 720px wide and writes compressed WebP
//
// Usage: node scripts/prepare-screens.mjs <sourceDir>
// sourceDir holds one 1080x2400 PNG per name below, such as home.png.
// Take them in dark mode from a demo society: never show real residents, phone numbers or photos.

import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const srcDir = process.argv[2];
if (!srcDir) throw new Error("Usage: node scripts/prepare-screens.mjs <sourceDir>");
const outDir = path.resolve("public/screens");
fs.mkdirSync(outDir, { recursive: true });

const TOP_CROP = 96; // status bar height on a 1080x2400 capture
const BOTTOM_CROP = 60; // gesture bar

const NAMES = [
  "home", "home-more", "visitors", "parking", "services", "community",
  "amenity", "payments", "expenses", "buy-sell", "requests", "complaint",
];

for (const name of NAMES) {
  const input = path.join(srcDir, `${name}.png`);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${name}: ${input} not found`);
    continue;
  }
  const meta = await sharp(input).metadata();
  await sharp(input)
    .extract({ left: 0, top: TOP_CROP, width: meta.width, height: meta.height - TOP_CROP - BOTTOM_CROP })
    .resize({ width: 720 })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, `${name}.webp`));
  console.log(`✓ ${name}.webp`);
}
