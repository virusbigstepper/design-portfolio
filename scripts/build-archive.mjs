/**
 * Build web derivatives for the Visual Archive.
 *
 * The originals in assets/visual-archive total ~594 MB, which cannot be served.
 * This script writes resized WebP copies to public/images/archive/ and emits a
 * manifest with real measured dimensions.
 *
 * The originals are never modified, moved or deleted. Artwork is only resized
 * and re-encoded for delivery — no crop, no recolour, no substitution.
 *
 *   w800/   canvas display
 *   w1600/  focus viewer
 *
 * Run: node scripts/build-archive.mjs
 */
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const SRC = "assets/visual-archive";
const OUT = "public/images/archive";
const SIZES = [
  { dir: "w800", width: 800, quality: 78 },
  { dir: "w1600", width: 1600, quality: 82 },
];

/** URL-safe name derived from the original filename. */
function slug(file) {
  const base = path.basename(file, path.extname(file));
  return base
    .replace(/\s*\(\d+\)\s*$/, "") // "VagabondPoster (1)" -> "VagabondPoster"
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-zA-Z0-9-]/g, "")
    .replace(/-+/g, "-")
    .toLowerCase();
}

fs.mkdirSync(OUT, { recursive: true });
for (const s of SIZES) fs.mkdirSync(path.join(OUT, s.dir), { recursive: true });

const files = fs
  .readdirSync(SRC)
  .filter((f) => !f.startsWith("."))
  .sort((a, b) => a.localeCompare(b));

const manifest = [];
const seen = new Set();

for (const file of files) {
  const id = slug(file);
  if (seen.has(id)) {
    console.log(`DUPLICATE SLUG SKIPPED: ${file} -> ${id}`);
    continue;
  }

  // Video: copied as-is. 5.7 MB is acceptable and re-encoding needs ffmpeg.
  if (/\.(mp4|mov|webm)$/i.test(file)) {
    const dest = `${id}${path.extname(file).toLowerCase()}`;
    fs.copyFileSync(path.join(SRC, file), path.join(OUT, dest));
    manifest.push({
      id,
      source: file,
      kind: "video",
      src: `/images/archive/${dest}`,
      width: 1080,
      height: 1920,
    });
    seen.add(id);
    console.log(`video   ${file} -> ${dest}`);
    continue;
  }

  const animated = /\.gif$/i.test(file);
  try {
    const input = sharp(path.join(SRC, file), {
      animated,
      limitInputPixels: false, // narcissist.gif exceeds the default limit
    });
    const meta = await input.metadata();
    const frames = meta.pages && meta.pages > 1 ? meta.pages : 1;
    const width = meta.width;
    const height = frames > 1 ? Math.round(meta.height / frames) : meta.height;

    for (const size of SIZES) {
      // Animated assets are kept smaller — every frame costs bytes.
      const target = animated ? Math.min(size.width, 700) : size.width;
      const out = path.join(OUT, size.dir, `${id}.webp`);
      await sharp(path.join(SRC, file), { animated, limitInputPixels: false })
        .resize({ width: Math.min(target, width), withoutEnlargement: true })
        .webp({ quality: animated ? 60 : size.quality, effort: 4 })
        .toFile(out);
    }

    manifest.push({
      id,
      source: file,
      kind: animated ? "animated" : "image",
      src: `/images/archive/w800/${id}.webp`,
      full: `/images/archive/w1600/${id}.webp`,
      width,
      height,
      frames,
    });
    seen.add(id);
    console.log(
      `${animated ? "animated" : "image  "} ${file} -> ${id}.webp (${width}x${height}${frames > 1 ? `, ${frames}f` : ""})`,
    );
  } catch (e) {
    console.log(`FAILED  ${file}: ${e.message}`);
  }
}

fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 2),
);

const bytes = (dir) =>
  fs
    .readdirSync(dir)
    .reduce((sum, f) => sum + fs.statSync(path.join(dir, f)).size, 0);

console.log(`\nmanifest entries: ${manifest.length}`);
for (const s of SIZES) {
  console.log(`  ${s.dir}: ${(bytes(path.join(OUT, s.dir)) / 1024 / 1024).toFixed(1)} MB`);
}
