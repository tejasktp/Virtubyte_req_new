/**
 * Compress raster images and ensure WebP variants exist under public/images/.
 * Usage: node scripts/optimize-images.mjs [--remove-originals]
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const IMAGES_ROOT = path.join(process.cwd(), "public", "images");
const REMOVE_ORIGINALS = process.argv.includes("--remove-originals");
const REMOVE_DUPLICATES = process.argv.includes("--remove-duplicates");
const RECOMPRESS_WEBP = process.argv.includes("--recompress-webp");
const SKIP_DIRS = new Set(["favicons"]);
const RASTER_EXT = new Set([".png", ".jpg", ".jpeg"]);

const stats = {
  converted: 0,
  recompressed: 0,
  skipped: 0,
  removed: 0,
  savedBytes: 0,
};

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

async function toWebpBuffer(inputPath) {
  const image = sharp(inputPath, { failOn: "none" });
  const meta = await image.metadata();
  const hasAlpha = meta.hasAlpha === true;

  return image
    .webp({
      quality: hasAlpha ? 85 : 80,
      effort: 6,
      smartSubsample: true,
    })
    .toBuffer();
}

async function writeIfSmaller(targetPath, buffer, previousSize) {
  if (buffer.length >= previousSize) {
    stats.skipped++;
    return false;
  }
  const tempPath = `${targetPath}.opt.tmp`;
  fs.writeFileSync(tempPath, buffer);
  if (fs.existsSync(targetPath)) fs.unlinkSync(targetPath);
  fs.renameSync(tempPath, targetPath);
  stats.savedBytes += previousSize - buffer.length;
  return true;
}

async function convertRaster(filePath) {
  const webpPath = filePath.replace(/\.(png|jpe?g)$/i, ".webp");
  const inputSize = fs.statSync(filePath).size;
  const buffer = await toWebpBuffer(filePath);

  if (fs.existsSync(webpPath)) {
    const existingSize = fs.statSync(webpPath).size;
    if (!(await writeIfSmaller(webpPath, buffer, existingSize))) {
      return;
    }
  } else {
    fs.writeFileSync(webpPath, buffer);
    stats.savedBytes += Math.max(0, inputSize - buffer.length);
  }

  stats.converted++;

  if (REMOVE_ORIGINALS && fs.existsSync(webpPath)) {
    const webpSize = fs.statSync(webpPath).size;
    if (webpSize < inputSize) {
      fs.unlinkSync(filePath);
      stats.removed++;
    }
  }
}

async function recompressWebp(filePath) {
  const previousSize = fs.statSync(filePath).size;
  const buffer = await toWebpBuffer(filePath);
  if (await writeIfSmaller(filePath, buffer, previousSize)) {
    stats.recompressed++;
  }
}

async function main() {
  if (!fs.existsSync(IMAGES_ROOT)) {
    console.error("public/images not found");
    process.exit(1);
  }

  if (REMOVE_DUPLICATES) {
    for (const filePath of walk(IMAGES_ROOT)) {
      const ext = path.extname(filePath).toLowerCase();
      if (!RASTER_EXT.has(ext)) continue;
      const webpPath = filePath.replace(/\.(png|jpe?g)$/i, ".webp");
      if (!fs.existsSync(webpPath)) continue;
      const size = fs.statSync(filePath).size;
      fs.unlinkSync(filePath);
      stats.removed++;
      stats.savedBytes += size;
    }
    const savedMb = (stats.savedBytes / (1024 * 1024)).toFixed(2);
    console.log(
      JSON.stringify({ removed: stats.removed, savedMb, mode: "remove-duplicates" }, null, 2),
    );
    return;
  }

  const files = walk(IMAGES_ROOT);

  for (const filePath of files) {
    const ext = path.extname(filePath).toLowerCase();
    if (ext === ".webp" && RECOMPRESS_WEBP) {
      await recompressWebp(filePath);
    } else if (RASTER_EXT.has(ext)) {
      await convertRaster(filePath);
    }
  }

  const savedMb = (stats.savedBytes / (1024 * 1024)).toFixed(2);
  console.log(
    JSON.stringify(
      {
        converted: stats.converted,
        recompressed: stats.recompressed,
        skipped: stats.skipped,
        removed: stats.removed,
        savedMb,
        removeOriginals: REMOVE_ORIGINALS,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
