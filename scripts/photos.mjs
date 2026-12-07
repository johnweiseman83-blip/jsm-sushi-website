// Crops, resizes and compresses the Commons photos from photos-raw/ into assets/photos/ (WebP plus JPEG).
// Run: npm run photos            (build every output)
//      npm run photos -- preview (small previews in photos-raw/preview/ to choose crops)
import { mkdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { OUTPUTS } from './photos-outputs.mjs';
import { SOURCES } from './photos-sources.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = join(root, 'photos-raw');
const outDir = join(root, 'assets', 'photos');
const QUALITY = 78;

if (process.argv[2] === 'preview') {
  const previewDir = join(rawDir, 'preview');
  await mkdir(previewDir, { recursive: true });
  for (const key of Object.keys(SOURCES)) {
    await sharp(join(rawDir, `${key}.jpg`)).resize({ width: 480 }).jpeg({ quality: 70 }).toFile(join(previewDir, `${key}.jpg`));
  }
  console.log(`Previews in ${previewDir}`);
  process.exit(0);
}

await mkdir(outDir, { recursive: true });

for (const output of OUTPUTS) {
  const input = sharp(join(rawDir, `${output.source}.jpg`));
  const { width, height } = await input.metadata();

  // crop: fractions of the source { left, top, width, height } (0 to 1), chosen by eye from the previews.
  const crop = output.crop ?? { left: 0, top: 0, width: 1, height: 1 };
  const region = {
    left: Math.round(crop.left * width),
    top: Math.round(crop.top * height),
    width: Math.round(crop.width * width),
    height: Math.round(crop.height * height),
  };

  const pipeline = input.extract(region).resize({ width: output.width, height: output.height, fit: 'cover' });
  const webp = await pipeline.clone().webp({ quality: QUALITY }).toFile(join(outDir, `${output.name}.webp`));
  await pipeline.clone().jpeg({ quality: QUALITY, mozjpeg: true }).toFile(join(outDir, `${output.name}.jpg`));
  console.log(`${output.name}: ${webp.width}x${webp.height}, webp ${(webp.size / 1024).toFixed(0)} KB`);
}
