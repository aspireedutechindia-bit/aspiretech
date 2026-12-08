/**
 * Pre-build image pipeline (runs automatically before `npm run dev` and `npm run build`).
 *
 * next/image optimisation needs a server, which static hosting doesn't have, so we do it here:
 *   assets/images/<name>.(png|jpg|jpeg|webp)  →  public/images/<name>-<width>.(avif|webp)
 * and write src/lib/image-manifest.json (intrinsic size, generated widths, tiny blur placeholder)
 * which <Picture> uses to emit a responsive <picture> with explicit width/height (no layout shift).
 *
 * To add a photo: drop it in assets/images/ and reference it as <Picture name="file-name" />.
 */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "assets", "images");
const OUT_DIR = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "src", "lib", "image-manifest.json");
const LOGO_DIR = path.join(ROOT, "public", "assets");

const WIDTHS = [400, 640, 960, 1280, 1600];
const AVIF = { quality: 52, effort: 4 };
const WEBP = { quality: 74, effort: 5 };

mkdirSync(OUT_DIR, { recursive: true });

const isNewer = (target, source) =>
  existsSync(target) && statSync(target).mtimeMs >= statSync(source).mtimeMs;

const files = readdirSync(SRC_DIR).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
const manifest = {};
let generated = 0;

for (const file of files.sort()) {
  const name = file.replace(/\.[^.]+$/, "");
  const src = path.join(SRC_DIR, file);
  const meta = await sharp(src).metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  const widths = WIDTHS.filter((w) => w < width);
  if (widths.length === 0 || width - widths.at(-1) > 120) widths.push(width);

  for (const w of widths) {
    for (const [ext, opts] of [
      ["avif", AVIF],
      ["webp", WEBP],
    ]) {
      const out = path.join(OUT_DIR, `${name}-${w}.${ext}`);
      if (isNewer(out, src)) continue;
      await sharp(src)
        .resize({ width: w, withoutEnlargement: true })
        .flatten({ background: "#ffffff" })
        [ext](opts)
        .toFile(out);
      generated++;
    }
  }

  const blurBuf = await sharp(src)
    .resize({ width: 16 })
    .flatten({ background: "#ffffff" })
    .webp({ quality: 40 })
    .toBuffer();

  manifest[name] = {
    width,
    height,
    widths,
    blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
  };
}

// Logo: emit a WebP twin next to each PNG in public/assets.
for (const file of readdirSync(LOGO_DIR).filter((f) => f.endsWith(".png"))) {
  const src = path.join(LOGO_DIR, file);
  const out = src.replace(/\.png$/, ".webp");
  if (isNewer(out, src)) continue;
  await sharp(src).webp({ quality: 90, alphaQuality: 100, effort: 6 }).toFile(out);
  generated++;
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `[images] ${files.length} source images · ${generated} files generated · manifest → src/lib/image-manifest.json`,
);
