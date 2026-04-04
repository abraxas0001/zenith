/**
 * Convert HEIC stills → JPG and MOV clips → H.264 MP4 under public/media.
 * Run: npm run convert-media
 *
 * HEIC: heic-convert (handles iPhone HEVC-in-HEIC when sharp/libvips cannot).
 * Video: ffmpeg-static (H.264 + AAC, web-playable).
 */

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const convertHeic = require("heic-convert");
const ffmpegPath = require("ffmpeg-static");

const PUBLIC_MEDIA = path.join(__dirname, "..", "public", "media");

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function ffmpeg(args) {
  if (!ffmpegPath) throw new Error("ffmpeg-static binary not found");
  execFileSync(ffmpegPath, args, { stdio: "inherit" });
}

async function heicToJpg(input, output) {
  const inputBuffer = fs.readFileSync(input);
  let jpegBuffer;
  try {
    jpegBuffer = await convertHeic({
      buffer: inputBuffer,
      format: "JPEG",
      quality: 0.88,
    });
  } catch (e) {
    console.warn(`heic-convert failed for ${path.basename(input)}: ${e.message}`);
    console.warn("trying ffmpeg (heif demuxer)…");
    try {
      ffmpeg(["-y", "-f", "heif", "-i", input, "-q:v", "2", output]);
      return "ffmpeg-heif";
    } catch {
      ffmpeg(["-y", "-i", input, "-q:v", "2", output]);
      return "ffmpeg-auto";
    }
  }
  fs.writeFileSync(output, Buffer.from(jpegBuffer));
  return "heic-convert";
}

function movToMp4(input, output) {
  try {
    ffmpeg([
      "-y",
      "-i",
      input,
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "23",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      output,
    ]);
  } catch (e) {
    console.warn("retry MOV → MP4 without audio map…");
    ffmpeg([
      "-y",
      "-i",
      input,
      "-c:v",
      "libx264",
      "-preset",
      "medium",
      "-crf",
      "23",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      "-an",
      output,
    ]);
  }
}

async function main() {
  if (!fs.existsSync(PUBLIC_MEDIA)) {
    console.error("Missing folder:", PUBLIC_MEDIA);
    process.exit(1);
  }

  const files = walk(PUBLIC_MEDIA);
  const heics = files.filter((f) => /\.heic$/i.test(f));
  const movs = files.filter((f) => /\.mov$/i.test(f));

  console.log(`Found ${heics.length} HEIC, ${movs.length} MOV`);

  for (const input of heics) {
    const output = input.replace(/\.heic$/i, ".jpg");
    if (fs.existsSync(output)) {
      const inM = fs.statSync(input).mtimeMs;
      const outM = fs.statSync(output).mtimeMs;
      if (outM >= inM) {
        console.log("skip (jpg newer):", path.basename(output));
        continue;
      }
    }
    console.log("HEIC → JPG:", path.relative(PUBLIC_MEDIA, input));
    await heicToJpg(input, output);
  }

  for (const input of movs) {
    const output = input.replace(/\.mov$/i, ".mp4");
    if (fs.existsSync(output)) {
      const inM = fs.statSync(input).mtimeMs;
      const outM = fs.statSync(output).mtimeMs;
      if (outM >= inM) {
        console.log("skip (mp4 newer):", path.basename(output));
        continue;
      }
    }
    console.log("MOV → MP4:", path.relative(PUBLIC_MEDIA, input));
    movToMp4(input, output);
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
