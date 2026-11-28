/**
 * Export raw source images into AVIF + WebP at 480 / 768 / 1200 / 1920 widths
 * into public/images/{dishes,hero,atmosphere}/.
 *
 * Usage:
 *   node scripts/export-images.mjs <raw-source-dir>
 *
 * Expected input files inside <raw-source-dir>:
 *   dishes/<slug>.(png|jpg|jpeg|webp)
 *   hero/hero-signature.(png|jpg|jpeg|webp)
 *   atmosphere/<slug>.(png|jpg|jpeg|webp)
 *
 * Requires `sharp` installed locally or via NODE_PATH.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const WIDTHS = [480, 768, 1200, 1920];
const GROUPS = ['dishes', 'hero', 'atmosphere'];
const EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

const rawDir = process.argv[2];
if (!rawDir) {
  console.error('Usage: node scripts/export-images.mjs <raw-source-dir>');
  process.exit(1);
}

const publicImagesDir = path.resolve(import.meta.dirname, '..', 'public', 'images');

for (const group of GROUPS) {
  const inGroup = path.join(rawDir, group);
  const outGroup = path.join(publicImagesDir, group);
  fs.mkdirSync(outGroup, { recursive: true });
  if (!fs.existsSync(inGroup)) continue;

  for (const file of fs.readdirSync(inGroup)) {
    const ext = path.extname(file).toLowerCase();
    if (!EXTS.has(ext)) continue;

    const slug = path.basename(file, ext);
    const inputPath = path.join(inGroup, file);

    for (const w of WIDTHS) {
      const base = path.join(outGroup, `${slug}-${w}`);
      await sharp(inputPath)
        .rotate()
        .resize({ width: w, withoutEnlargement: false })
        .avif({ quality: 58, effort: 6 })
        .toFile(`${base}.avif`);

      await sharp(inputPath)
        .rotate()
        .resize({ width: w, withoutEnlargement: false })
        .webp({ quality: 80 })
        .toFile(`${base}.webp`);
    }

    if (group === 'hero') {
      const mobileHeroWebp = path.join(outGroup, `${slug}-768.webp`);
      const sizeKb = (fs.statSync(mobileHeroWebp).size / 1024).toFixed(1);
      console.log(`Hero mobile 768.webp: ${sizeKb} KB (target <= 250 KB)`);
    }
    console.log(`Exported ${group}/${slug} -> 480, 768, 1200, 1920 (.avif + .webp)`);
  }
}
