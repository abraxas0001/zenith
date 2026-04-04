/**
 * One-shot: pull from sibling folders (Finished Project Sample 1/2, Site 1/2),
 * convert HEIC/MOV, refresh clip posters. Skips any step whose source folder is missing
 * (e.g. on CI or a clone that only has zenith-site).
 *
 * Run from zenith-site: npm run sync-local-media
 */

const fs = require("fs");
const { execSync } = require("child_process");
const path = require("path");

const ROOT = path.join(__dirname, "..");

function run(script) {
  console.log(`\n--- ${script} ---\n`);
  execSync(`node "${path.join(__dirname, script)}"`, { stdio: "inherit", cwd: ROOT });
}

function main() {
  const sample1 = path.join(ROOT, "..", "Finished Project - Sample 1");
  const sample2 = path.join(ROOT, "..", "Finished Project - Sample 2");
  const site1 = path.join(ROOT, "..", "Site - 1 - Bucchenalli");
  const site2 = path.join(ROOT, "..", "Site 2 - Halliked");

  if (fs.existsSync(sample1)) run("sync-finished-sample1.cjs");
  else console.warn("\n[skip] Finished Project - Sample 1 not found next to zenith-site");

  if (fs.existsSync(sample2)) run("sync-sample2-media.cjs");
  else console.warn("\n[skip] Finished Project - Sample 2 not found next to zenith-site");

  if (fs.existsSync(site1)) run("sync-buchenalli-from-site.cjs");
  else console.warn("\n[skip] Site - 1 - Bucchenalli not found next to zenith-site");

  if (fs.existsSync(site2)) run("sync-hallikhed-from-site.cjs");
  else console.warn("\n[skip] Site 2 - Halliked not found next to zenith-site");

  console.log("\n--- convert-media ---\n");
  execSync("npm run convert-media", { stdio: "inherit", cwd: ROOT });
  console.log("\n--- extract-clip-posters ---\n");
  execSync("npm run extract-clip-posters", { stdio: "inherit", cwd: ROOT });
  console.log("\nLocal media pipeline finished (public/media updated where sources existed).");
}

main();
