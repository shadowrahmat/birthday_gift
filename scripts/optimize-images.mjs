/**
 * Automatic Image Optimizer — converts all images in ./asset to .webp (< 230 KB)
 * Usage: node scripts/optimize-images.mjs
 */
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharpPath = process.env.SHARP_PATH || "sharp";
const sharp = require(sharpPath);

const ASSET_DIR = path.resolve("e:/birthday_gift/asset");
const BACKUP_DIR = process.env.BACKUP_DIR || "";
const MAX_BYTES = 220_000; // Strictly under both 230,000 bytes (230 kB) and 235,520 bytes (230 KiB)
const SOURCE_EXTS = new Set([".jpg", ".jpeg", ".png", ".avif", ".tiff", ".bmp", ".webp"]);

function sanitizeStem(stem) {
  return stem
    .trim()
    .replace(/[,]+/g, "")
    .replace(/\s+/g, "-");
}

async function encodeUnderLimit(inputBuffer) {
  const meta = await sharp(inputBuffer).metadata();
  const origMax = Math.max(meta.width || 1600, meta.height || 1600);

  const dims = [1600, 1440, 1280, 1152, 1024].map((d) => Math.min(d, origMax));
  const qualities = [84, 80, 76, 72, 68];

  for (const maxDim of dims) {
    for (const quality of qualities) {
      const buf = await sharp(inputBuffer)
        .rotate() // Respect EXIF orientation
        .resize({
          width: maxDim,
          height: maxDim,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({
          quality,
          effort: 6,
          smartSubsample: true,
        })
        .toBuffer();

      if (buf.length <= MAX_BYTES) {
        const outMeta = await sharp(buf).metadata();
        return { buf, quality, width: outMeta.width, height: outMeta.height };
      }
    }
  }

  // Fallback tighter pass if an image has unusually dense high-frequency noise
  const buf = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 960, height: 960, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 64, effort: 6, smartSubsample: true })
    .toBuffer();
  const outMeta = await sharp(buf).metadata();
  return { buf, quality: 64, width: outMeta.width, height: outMeta.height };
}

async function main() {
  if (BACKUP_DIR) {
    await fs.mkdir(BACKUP_DIR, { recursive: true });
  }

  const entries = await fs.readdir(ASSET_DIR, { withFileTypes: true });
  const files = entries.filter(
    (e) => e.isFile() && SOURCE_EXTS.has(path.extname(e.name).toLowerCase())
  );

  console.log(`Found ${files.length} image(s) in ${ASSET_DIR}\n`);

  const results = [];
  for (const file of files) {
    const srcPath = path.join(ASSET_DIR, file.name);
    const ext = path.extname(file.name);
    const stem = sanitizeStem(path.basename(file.name, ext));
    const outName = `${stem}.webp`;
    const outPath = path.join(ASSET_DIR, outName);

    const inputBuffer = await fs.readFile(srcPath);
    if (BACKUP_DIR && ext.toLowerCase() !== ".webp") {
      await fs.writeFile(path.join(BACKUP_DIR, file.name), inputBuffer);
    }

    const { buf, quality, width, height } = await encodeUnderLimit(inputBuffer);
    await fs.writeFile(outPath, buf);

    if (srcPath.toLowerCase() !== outPath.toLowerCase()) {
      await fs.unlink(srcPath);
    }

    const origKB = (inputBuffer.length / 1024).toFixed(1);
    const newKB = (buf.length / 1024).toFixed(1);
    console.log(
      `${file.name} (${origKB} KB) -> ${outName} (${newKB} KB, ${width}x${height}, q=${quality})`
    );
    results.push({ outName, bytes: buf.length, width, height, quality });
  }

  const over = results.filter((r) => r.bytes >= 230 * 1024 || r.bytes >= 230_000);
  console.log(`\nDone! Optimized ${results.length} images. Over 230KB: ${over.length}`);
  if (over.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
