#!/usr/bin/env node
// Proves whether review-only sample content is in a build. Scans only the
// output that ships (.next/server, .next/static, .next/standalone), never
// .next/cache, for the sample sentinel string and sample-* media files.
//
// Usage: node scripts/check-no-samples.mjs --expect absent|present
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SENTINEL = Buffer.from("__OCEANIA_SAMPLE__");
const ROOTS = [".next/server", ".next/static", ".next/standalone"];
const MAX_BYTES = 25_000_000;

const flag = process.argv.indexOf("--expect");
const expected = flag >= 0 ? process.argv[flag + 1] : undefined;
if (expected !== "absent" && expected !== "present") {
  console.error("usage: check-no-samples --expect absent|present");
  process.exit(2);
}

const roots = ROOTS.filter((root) => existsSync(root));
if (roots.length === 0) {
  console.error("no build output found; run `npm run build` first");
  process.exit(2);
}

const sentinelFiles = [];
const sampleMedia = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "node_modules") walk(path);
      continue;
    }
    if (path.includes("/static/media/") && entry.name.startsWith("sample-")) sampleMedia.push(path);
    if (statSync(path).size <= MAX_BYTES && readFileSync(path).includes(SENTINEL)) sentinelFiles.push(path);
  }
}

roots.forEach(walk);

console.log(`scanned ${roots.join(", ")}`);
console.log(`sentinel found in ${sentinelFiles.length} file(s); sample media files: ${sampleMedia.length}`);
for (const file of [...sentinelFiles, ...sampleMedia].slice(0, 8)) console.log(`  ${file}`);

if (expected === "absent" && sentinelFiles.length + sampleMedia.length > 0) {
  console.error("FAIL: review-only sample content is in this build");
  process.exit(1);
}
if (expected === "present" && (sentinelFiles.length === 0 || sampleMedia.length === 0)) {
  console.error("FAIL: expected sample data and sample media in this build");
  process.exit(1);
}
console.log(`OK: sample content ${expected}`);
