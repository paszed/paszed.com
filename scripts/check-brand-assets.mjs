import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const copies = [
  ["src/brand/mark.svg", "public/brand/mark.svg"],
  ["src/brand/app-icon.svg", "public/brand/app-icon.svg"],
  ["src/brand/app-icon.svg", "src/app/icon.svg"],
  ["public/brand/favicon.ico", "src/app/favicon.ico"],
  ["public/brand/apple-touch-icon.png", "src/app/apple-icon.png"],
];

for (const [source, target] of copies) {
  assert(
    readFileSync(source).equals(readFileSync(target)),
    `Brand asset mismatch: ${target} differs from ${source}`,
  );
}

const images = [
  ["favicon-16.png", 16, 16],
  ["favicon-32.png", 32, 32],
  ["favicon-48.png", 48, 48],
  ["icon-64.png", 64, 64],
  ["apple-touch-icon.png", 180, 180],
  ["android-chrome-192x192.png", 192, 192],
  ["android-chrome-512x512.png", 512, 512],
  ["profile.png", 1024, 1024],
  ["share-card.png", 1200, 630],
];

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

for (const [filename, width, height] of images) {
  const file = readFileSync(`public/brand/${filename}`);

  assert(file.subarray(0, 8).equals(pngSignature), `Invalid PNG: ${filename}`);
  assert.equal(file.readUInt32BE(16), width, `Incorrect width: ${filename}`);
  assert.equal(file.readUInt32BE(20), height, `Incorrect height: ${filename}`);
}

console.log(`Brand assets OK: ${copies.length} synchronized copies, ${images.length} verified images.`);
