/**
 * Copy raw iPhone exports from ../Site - 1 - Bucchenalli into public/media/buchenalli
 * using the same names the site expects (buchenalli-01..07).
 *
 * Run: npm run sync-buchenalli
 * Then: npm run convert-media (HEIC→JPG, MOV→MP4)
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DEST = path.join(ROOT, "public", "media", "buchenalli");
const SOURCE =
  process.env.BUCHENALLI_SOURCE || path.join(ROOT, "..", "Site - 1 - Bucchenalli");

/** Order matches current curated set (IMG_* → buchenalli-NN). */
const MAP = [
  ["IMG_5172.HEIC", "buchenalli-01.heic"],
  ["IMG_5173.HEIC", "buchenalli-02.heic"],
  ["IMG_5185.MOV", "buchenalli-03.mov"],
  ["IMG_5186.mov", "buchenalli-04.mov"],
  ["IMG_5187.mov", "buchenalli-05.mov"],
  ["IMG_5188.mov", "buchenalli-06.mov"],
  ["IMG_5189.mov", "buchenalli-07.mov"],
];

function resolveSource(base, wanted) {
  const exact = path.join(base, wanted);
  if (fs.existsSync(exact)) return exact;
  const lower = wanted.toLowerCase();
  const hit = fs.readdirSync(base).find((n) => n.toLowerCase() === lower);
  if (hit) return path.join(base, hit);
  return null;
}

function main() {
  if (!fs.existsSync(SOURCE)) {
    console.error(`Source not found:\n  ${SOURCE}`);
    process.exit(1);
  }

  fs.mkdirSync(DEST, { recursive: true });

  for (const [from, to] of MAP) {
    const src = resolveSource(SOURCE, from);
    if (!src) {
      console.error(`Missing source file: ${from} in ${SOURCE}`);
      process.exit(1);
    }
    const out = path.join(DEST, to);
    fs.copyFileSync(src, out);
    console.log(`${path.basename(src)} -> ${to}`);
  }

  console.log(`Done. Run: npm run convert-media`);
}

main();
