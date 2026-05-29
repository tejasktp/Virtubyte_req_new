/**
 * Extra pass on static export output: minify any JS/CSS under out/_next/static.
 * Next.js already minifies in production; this catches edge cases for cPanel deploys.
 *
 * Runs automatically via `postbuild` when ./out exists.
 */
import { existsSync } from "fs";
import { readdir, readFile, writeFile } from "fs/promises";
import { join, extname } from "path";
import { transform } from "esbuild";
import postcss from "postcss";
import cssnano from "cssnano";

const OUT_DIR = join(process.cwd(), "out");
const STATIC_DIR = join(OUT_DIR, "_next", "static");

async function walk(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) {
      await walk(path, files);
    } else {
      files.push(path);
    }
  }
  return files;
}

function looksMinified(code) {
  const sample = code.slice(0, 2000);
  const lines = sample.split("\n").length;
  return lines <= 3 && sample.length > 80;
}

async function minifyFile(filePath) {
  const ext = extname(filePath);
  const code = await readFile(filePath, "utf8");
  if (!code.trim() || looksMinified(code)) {
    return { filePath, skipped: true };
  }

  if (ext === ".js") {
    const result = await transform(code, {
      loader: "js",
      minify: true,
      legalComments: "none",
      target: "es2020",
    });
    await writeFile(filePath, result.code);
    return { filePath, skipped: false, bytes: code.length - result.code.length };
  }

  if (ext === ".css") {
    const result = await postcss([
      cssnano({ preset: ["default", { discardComments: { removeAll: true } }] }),
    ]).process(code, { from: filePath });
    await writeFile(filePath, result.css);
    return {
      filePath,
      skipped: false,
      bytes: code.length - result.css.length,
    };
  }

  return { filePath, skipped: true };
}

async function main() {
  if (!existsSync(STATIC_DIR)) {
    console.log("minify-export: no out/_next/static — skipping");
    return;
  }

  const files = (await walk(STATIC_DIR)).filter((f) =>
    [".js", ".css"].includes(extname(f)),
  );

  let minified = 0;
  let saved = 0;

  for (const file of files) {
    const result = await minifyFile(file);
    if (!result.skipped) {
      minified++;
      saved += result.bytes ?? 0;
    }
  }

  console.log(
    `minify-export: ${minified} file(s) processed, ${(saved / 1024).toFixed(1)} KiB saved`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
