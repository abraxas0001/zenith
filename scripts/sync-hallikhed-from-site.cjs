/**
 * Copy raw exports from ../Site 2 - Halliked into public/media/hallikhed
 * using hallikhed-01..22 names expected by the site.
 *
 * Run: npm run sync-hallikhed
 * Then: npm run convert-media
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DEST = path.join(ROOT, "public", "media", "hallikhed");
const SOURCE = process.env.HALLIKHED_SOURCE || path.join(ROOT, "..", "Site 2 - Halliked");

/** Curated order: IMG numbers interleave HEIC + the three MOV slots (05, 15, 17). */
const MAP = [
  ["IMG_5182.HEIC", "hallikhed-01.heic"],
  ["IMG_5183.HEIC", "hallikhed-02.heic"],
  ["IMG_5184.HEIC", "hallikhed-03.heic"],
  ["IMG_5190.HEIC", "hallikhed-04.heic"],
  ["IMG_5191.mov", "hallikhed-05.mov"],
  ["IMG_5192.HEIC", "hallikhed-06.heic"],
  ["IMG_5193.HEIC", "hallikhed-07.heic"],
  ["IMG_5194.HEIC", "hallikhed-08.heic"],
  ["IMG_5195.HEIC", "hallikhed-09.heic"],
  ["IMG_5196.HEIC", "hallikhed-10.heic"],
  ["IMG_5197.HEIC", "hallikhed-11.heic"],
  ["IMG_5198.HEIC", "hallikhed-12.heic"],
  ["IMG_5199.HEIC", "hallikhed-13.heic"],
  ["IMG_5200.HEIC", "hallikhed-14.heic"],
  ["IMG_5201.mov", "hallikhed-15.mov"],
  ["IMG_5202.HEIC", "hallikhed-16.heic"],
  ["IMG_5203.mov", "hallikhed-17.mov"],
  ["IMG_5204.HEIC", "hallikhed-18.heic"],
  ["IMG_5205.HEIC", "hallikhed-19.heic"],
  ["IMG_5206.HEIC", "hallikhed-20.heic"],
  ["IMG_5207.HEIC", "hallikhed-21.heic"],
  ["IMG_5208.HEIC", "hallikhed-22.heic"],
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
