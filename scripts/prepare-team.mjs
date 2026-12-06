// Turns the original team photos (assets/team-originals) into the web-ready portraits in public/team.
// Every portrait is cropped to the same 4:5 shape around the face, then saved as WebP.
//
// Usage: node scripts/prepare-team.mjs
// To add someone: put their original photo in assets/team-originals, add a line below with the
// crop (left, top, width, height in original pixels; height should be width x 1.25), run the script,
// and add them to src/content/team.ts.

import sharp from "sharp";
import path from "node:path";
import fs from "node:fs";

const srcDir = path.resolve("assets/team-originals");
const outDir = path.resolve("public/team");
fs.mkdirSync(outDir, { recursive: true });

const OUT_WIDTH = 640; // 640 x 800, sharp on retina screens at the card size

/** [original file, output name, crop] */
const PEOPLE = [
  ["Devansh Sankritya CEO.jpeg", "devansh-sankritya", { left: 20, top: 0, width: 1280, height: 1600 }],
  ["Harsh Raj CSO.jpeg", "harsh-raj", { left: 0, top: 40, width: 864, height: 1080 }],
  // Cropped in from the right so the open sea is gone and he fills the frame
  ["Jishnu Khargarhia CTO.jpeg", "jishnu-khargarhia", { left: 0, top: 470, width: 600, height: 750 }],
  // Cropped from the right edge to leave out the other person's sleeve
  ["Varnayu Attree.jpeg", "varnayu-attree", { left: 200, top: 70, width: 700, height: 875 }],
  ["Shiven Kumar FOUNDING ASSOCIATE.jpeg", "shiven-kumar", { left: 0, top: 60, width: 691, height: 864 }],
];

for (const [file, name, crop] of PEOPLE) {
  const input = path.join(srcDir, file);
  if (!fs.existsSync(input)) {
    console.warn(`skip ${name}: ${file} not found`);
    continue;
  }
  await sharp(input)
    .rotate() // respect the phone's orientation tag
    .extract(crop)
    .resize(OUT_WIDTH, Math.round(OUT_WIDTH * 1.25), { fit: "cover" })
    .webp({ quality: 85 })
    .toFile(path.join(outDir, `${name}.webp`));
  console.log(`✓ ${name}.webp`);
}
