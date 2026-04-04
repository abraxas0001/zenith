/**
 * JPEG poster frames for property clips (after MOV→MP4 conversion).
 * Run: npm run extract-clip-posters
 */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ffmpegPath = require("ffmpeg-static");
const ROOT = path.join(__dirname, "..");
const PUBLIC_MEDIA = path.join(ROOT, "public", "media");

const JOBS = [
  ["buchenalli/buchenalli-03.mp4", "buchenalli/buchenalli-03-poster.jpg"],
  ["buchenalli/buchenalli-04.mp4", "buchenalli/buchenalli-04-poster.jpg"],
  ["buchenalli/buchenalli-05.mp4", "buchenalli/buchenalli-05-poster.jpg"],
  ["buchenalli/buchenalli-06.mp4", "buchenalli/buchenalli-06-poster.jpg"],
  ["buchenalli/buchenalli-07.mp4", "buchenalli/buchenalli-07-poster.jpg"],
  ["hallikhed/hallikhed-05.mp4", "hallikhed/hallikhed-05-poster.jpg"],
  ["hallikhed/hallikhed-15.mp4", "hallikhed/hallikhed-15-poster.jpg"],
  ["hallikhed/hallikhed-17.mp4", "hallikhed/hallikhed-17-poster.jpg"],
];

function ffmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static binary not found");
  execFileSync(ffmpegPath, args, { stdio: "inherit" });
}

function main() {
  for (const [relVideo, relPoster] of JOBS) {
    const video = path.join(PUBLIC_MEDIA, relVideo);
    const poster = path.join(PUBLIC_MEDIA, relPoster);
    if (!fs.existsSync(video)) {
      console.warn(`skip (no video): ${relVideo}`);
      continue;
    }
    console.log(`${relVideo} -> ${relPoster}`);
    ffmpeg(["-y", "-ss", "1", "-i", video, "-frames:v", "1", "-q:v", "3", "-update", "1", poster]);
  }
  console.log("Done.");
}

main();
