// Renders the Open Graph share image and the advertiser media kit PDF from the HTML sources
// in this folder, using a locally installed Chrome or Edge in headless mode.
//
// Usage: node scripts/render-assets.mjs
// Set CHROME_PATH if Chrome/Edge is installed somewhere unusual.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error("Chrome or Edge not found. Set CHROME_PATH.");

const root = path.resolve(".");
const url = (file) => pathToFileURL(path.join(root, "scripts", file)).href;
const common = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--virtual-time-budget=4000"];

mkdirSync(path.join(root, "public/media-kit"), { recursive: true });

execFileSync(chrome, [
  ...common,
  "--window-size=1200,630",
  `--screenshot=${path.join(root, "public/og-image.png")}`,
  url("og-image.html"),
]);
console.log("✓ og-image.png");

execFileSync(chrome, [
  ...common,
  "--no-pdf-header-footer",
  `--print-to-pdf=${path.join(root, "public/media-kit/enclavemark-media-kit.pdf")}`,
  url("media-kit.html"),
]);
console.log("✓ media kit PDF");
