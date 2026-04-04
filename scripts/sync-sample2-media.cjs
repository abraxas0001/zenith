/**
 * Copy MP4s from "Finished Project - Sample 2" into public/media/finished-sample-2
 * as video-01..04.mp4 and extract poster-01..04.jpg (for thumbnails + video posters).
 *
 * Run from zenith-site: npm run sync-sample2
 *
 * Source folder: sibling of zenith-site — ../Finished Project - Sample 2
 * Override: SAMPLE2_SOURCE=/path/to/folder node scripts/sync-sample2-media.cjs
 */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ffmpegPath = require("ffmpeg-static");

const ROOT = path.join(__dirname, "..");
const DEST = path.join(ROOT, "public", "media", "finished-sample-2");
const DEFAULT_SOURCE = path.join(ROOT, "..", "Finished Project - Sample 2");
const SOURCE = process.env.SAMPLE2_SOURCE || DEFAULT_SOURCE;

function ffmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static binary not found");
  execFileSync(ffmpegPath, args, { stdio: "inherit" });
}

function main() {
  if (!fs.existsSync(SOURCE)) {
    console.error(`Source folder not found:\n  ${SOURCE}\nSet SAMPLE2_SOURCE to your Sample 2 folder.`);
    process.exit(1);
  }

  const videos = fs
    .readdirSync(SOURCE)
    .filter((n) => /\.(mp4|MP4|mov|MOV)$/i.test(n))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));

  if (videos.length === 0) {
    console.error(`No video files in:\n  ${SOURCE}`);
    process.exit(1);
  }

  if (videos.length > 4) {
    console.warn(`Found ${videos.length} videos; using first 4 after sort.`);
  }

  fs.mkdirSync(DEST, { recursive: true });

  const take = videos.slice(0, 4);
  for (let i = 0; i < take.length; i++) {
    const idx = String(i + 1).padStart(2, "0");
    const srcFile = path.join(SOURCE, take[i]);
    const destMp4 = path.join(DEST, `video-${idx}.mp4`);
    const destPoster = path.join(DEST, `poster-${idx}.jpg`);

    console.log(`Copy ${take[i]} -> video-${idx}.mp4`);
    fs.copyFileSync(srcFile, destMp4);

    console.log(`Poster frame -> poster-${idx}.jpg`);
    ffmpeg([
      "-y",
      "-ss",
      "1.5",
      "-i",
      destMp4,
      "-frames:v",
      "1",
      "-q:v",
      "3",
      "-update",
      "1",
      destPoster,
    ]);
  }

  console.log(`Done. Output: ${DEST}`);
}

main();
