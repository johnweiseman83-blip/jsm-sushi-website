// Writes CREDITS.md from the photo list, so every photo the page ships has its license row.
// Run: npm run photos:credits
import { writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OUTPUTS } from './photos-outputs.mjs';
import { SOURCES, LICENSE_URLS, filePage } from './photos-sources.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const rows = OUTPUTS.map(({ name, source, width, height }) => {
  const { title, author, license } = SOURCES[source];
  const licenseCell = `[${license}](${LICENSE_URLS[license]})`;
  return `| \`assets/photos/${name}.webp\` and \`.jpg\` | ${title} | ${author} | ${licenseCell} | [Commons file page](${filePage(title)}) | Cropped and resized to ${width}x${height}, saved as WebP and JPEG |`;
});

const text = `# Credits

## Photos

Every food photo on the page comes from [Wikimedia Commons](https://commons.wikimedia.org/).
Each row names the Commons file, its author exactly as Commons credits them, its license and the source page.
CC0 photos need no credit, but they are listed too so every shipped photo has a row.
The photos are not endorsed by their authors. Changes made here: cropped and resized
(by \`scripts/photos.mjs\`) and saved as WebP with a JPEG fallback.
Photos under CC BY-SA keep that license in their changed form.

| File in this repo | Commons file | Author | License | Source | What we changed |
|---|---|---|---|---|---|
${rows.join('\n')}

## Design and other images

The page design, the course illustrations that remain (icons, the customer avatar, the kanji backgrounds)
and the lessons are by [JS Mastery](https://jsmastery.com), from the course "HTML and CSS Guide for Beginners".
See \`README.md\`.
`;

await writeFile(join(root, 'CREDITS.md'), text);
console.log(`CREDITS.md written with ${rows.length} photo rows.`);
