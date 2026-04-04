/**
 * Copy stills + clips from ../Finished Project - Sample 1 into public/media/finished-sample-1
 * as photo-01..04.jpg and video-01..02.mp4 (sorted by filename for stable order).
 *
 * Run: npm run sync-sample1
 * Override: SAMPLE1_SOURCE=/path/to/folder
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DEST = path.join(ROOT, "public", "media", "finished-sample-1");
const SOURCE = process.env.SAMPLE1_SOURCE || path.join(ROOT, "..", "Finished Project - Sample 1");

function main() {
  if (!fs.existsSync(SOURCE)) {
    console.error(`Source not found:\n  ${SOURCE}`);
    process.exit(1);
  }

  const jpgs = fs
    .readdirSync(SOURCE)
    .filter((n) => /\.(jpe?g)$/i.test(n))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  const mp4s = fs
    .readdirSync(SOURCE)
    .filter((n) => /\.(mp4|mov|MOV)$/i.test(n))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

  if (jpgs.length < 4) console.warn(`Expected 4 JPGs, found ${jpgs.length}`);
  if (mp4s.length < 2) console.warn(`Expected 2 videos, found ${mp4s.length}`);

  fs.mkdirSync(DEST, { recursive: true });

  jpgs.slice(0, 4).forEach((name, i) => {
    const idx = String(i + 1).padStart(2, "0");
    const dest = path.join(DEST, `photo-${idx}.jpg`);
    fs.copyFileSync(path.join(SOURCE, name), dest);
    console.log(`${name} -> photo-${idx}.jpg`);
  });

  mp4s.slice(0, 2).forEach((name, i) => {
    const idx = String(i + 1).padStart(2, "0");
    const dest = path.join(DEST, `video-${idx}.mp4`);
    fs.copyFileSync(path.join(SOURCE, name), dest);
    console.log(`${name} -> video-${idx}.mp4`);
  });

  console.log(`Done. Output: ${DEST}`);
}

main();
