// Downloads the approved Commons photos (1600 px wide versions) into photos-raw/ (not in git).
// Run: npm run photos:download. Only the files in photos-sources.mjs, only from upload.wikimedia.org.
import { mkdir, writeFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOURCES } from './photos-sources.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = join(root, 'photos-raw');
const HEADERS = { 'User-Agent': 'SushiCourseProject/1.0' };
const API = 'https://commons.wikimedia.org/w/api.php';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const stripTags = (html = '') => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

// Be polite to Wikimedia: space out calls and wait when asked to (HTTP 429, Retry-After).
async function politeFetch(url) {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    await sleep(1500);
    const response = await fetch(url, { headers: HEADERS });
    if (response.status !== 429) return response;
    const wait = Number(response.headers.get('retry-after')) || 10 * (attempt + 1);
    console.log(`  rate limited, waiting ${wait}s`);
    await sleep(wait * 1000);
  }
  throw new Error(`Still rate limited: ${url}`);
}

async function info(title) {
  const params = new URLSearchParams({
    action: 'query',
    titles: `File:${title}`,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '1600',
    format: 'json',
    formatversion: '2',
  });
  const response = await politeFetch(`${API}?${params}`);
  if (!response.ok) throw new Error(`API ${response.status} for ${title}`);
  const data = await response.json();
  const page = data.query?.pages?.[0];
  const image = page?.imageinfo?.[0];
  if (!image?.thumburl) throw new Error(`No 1600 px version for ${title}`);
  const meta = image.extmetadata ?? {};
  return {
    thumburl: image.thumburl,
    width: image.thumbwidth,
    height: image.thumbheight,
    artist: stripTags(meta.Artist?.value),
    license: meta.LicenseShortName?.value,
    licenseUrl: meta.LicenseUrl?.value,
    descriptionUrl: image.descriptionurl,
  };
}

await mkdir(rawDir, { recursive: true });
const report = {};

for (const [key, source] of Object.entries(SOURCES)) {
  const file = join(rawDir, `${key}.jpg`);
  const details = await info(source.title);
  const url = new URL(details.thumburl);
  // Wikimedia's own image hosts only (the API now serves 1600 px versions from thumb.wikimedia.org).
  if (!['upload.wikimedia.org', 'thumb.wikimedia.org'].includes(url.hostname)) {
    throw new Error(`Refusing ${url.hostname} for ${source.title}`);
  }

  if (!(await exists(file))) {
    const response = await politeFetch(url);
    if (!response.ok) throw new Error(`Download ${response.status} for ${source.title}`);
    await writeFile(file, Buffer.from(await response.arrayBuffer()));
    await sleep(500);
  }
  report[key] = { title: source.title, ...details };
  console.log(`${key}: ${details.width}x${details.height} | ${details.license} | ${details.artist}`);
}

await writeFile(join(rawDir, 'meta.json'), `${JSON.stringify(report, null, 2)}\n`);
console.log(`Done: ${Object.keys(report).length} files in photos-raw/`);
