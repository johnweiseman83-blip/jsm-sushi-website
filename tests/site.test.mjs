// Builds the site once, then checks the built output in dist/.
// Run with `npm test`. Uses only Node's built in test runner and Vite's build API.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const BASE = '/jsm-sushi-website/';

// The seven page sections, in course order.
const EXPECTED_SECTIONS = ['header', 'hero', 'about-us', 'popular-foods', 'trending', 'subscribe', 'footer'];

let html = '';
let cssFiles = [];
let jsFiles = [];

before(async () => {
  await build({ root, logLevel: 'warn' });
  html = readFileSync(join(dist, 'index.html'), 'utf8');
  const built = readdirSync(join(dist, 'assets'));
  cssFiles = built.filter((name) => name.endsWith('.css')).map((name) => join(dist, 'assets', name));
  jsFiles = built.filter((name) => name.endsWith('.js')).map((name) => join(dist, 'assets', name));
});

function isLocal(ref) {
  return ref !== '' && !/^(?:[a-z]+:|\/\/|#)/i.test(ref);
}

// Turn a reference from a built file into a path inside dist/.
function toDistPath(ref, fromDir) {
  const clean = ref.split(/[?#]/)[0];
  if (clean.startsWith(BASE)) return join(dist, clean.slice(BASE.length));
  if (clean.startsWith('/')) return join(dist, clean.slice(1));
  return join(fromDir, clean);
}

test('page sections are present in course order', () => {
  const found = [...html.matchAll(/<(header|section|footer)\b[^>]*\bclass="([^"]+)"/g)].map(
    (match) => match[2].split(/\s+/)[0],
  );
  assert.deepEqual(found, EXPECTED_SECTIONS);
});

test('every local asset in index.html resolves to a file in dist', () => {
  const refs = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  const local = refs.filter(isLocal);
  assert.ok(local.length > 0, 'expected at least one local asset reference');
  for (const ref of local) {
    assert.ok(ref.startsWith(BASE), `${ref} should start with the Pages base ${BASE}`);
    assert.ok(existsSync(toDistPath(ref, dist)), `missing in dist: ${ref}`);
  }
});

test('every local url() in the built CSS resolves to a file in dist', () => {
  assert.ok(cssFiles.length > 0, 'expected a built stylesheet');
  for (const file of cssFiles) {
    const css = readFileSync(file, 'utf8');
    const refs = [...css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((match) => match[1]);
    for (const ref of refs.filter(isLocal)) {
      assert.ok(existsSync(toDistPath(ref, dirname(file))), `missing in dist: ${ref} (from ${file})`);
    }
  }
});

test('every img has non empty alt text', () => {
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  assert.ok(imgs.length > 0, 'expected at least one img');
  for (const img of imgs) {
    const alt = img.match(/\balt="([^"]*)"/);
    assert.ok(alt && alt[1].trim() !== '', `img without alt text: ${img}`);
  }
});

test('every in page link points at an element id that exists', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
  const targets = [...html.matchAll(/\bhref="#([^"]*)"/g)].map((match) => match[1]);
  assert.ok(targets.length > 0, 'expected at least one in page link');
  for (const target of targets) {
    assert.ok(target !== '' && ids.has(target), `link href="#${target}" has no matching id`);
  }
});

test('the subscribe form can never send data', () => {
  const forms = [...html.matchAll(/<form\b[^>]*>/g)].map((match) => match[0]);
  assert.equal(forms.length, 1, 'expected exactly one form (subscribe)');
  assert.match(forms[0], /\bmethod="dialog"/, 'subscribe form must use method="dialog"');
  assert.doesNotMatch(forms[0], /\baction=/, 'subscribe form must not have an action');

  const js = readFileSync(join(root, 'js', 'script.js'), 'utf8');
  assert.match(js, /preventDefault\(\)/, 'submit handler must prevent the default');
  assert.doesNotMatch(js, /\bfetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie/,
    'script must not make requests or store anything');
});

test('AOS starts exactly once, with its styles in the build', () => {
  // The source calls AOS.init once.
  const source = readFileSync(join(root, 'js', 'script.js'), 'utf8');
  assert.equal(source.match(/\bAOS\.init\(/g)?.length ?? 0, 1, 'js/script.js should call AOS.init once');

  // In the minified bundle that call is the only `.init({` and it carries the options.
  const js = jsFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
  const calls = js.match(/\.init\(\{[^}]*\}/g) ?? [];
  assert.equal(calls.length, 1, `expected one AOS init call in the built JS, found ${calls.length}`);
  assert.match(calls[0], /duration:/);
  assert.match(calls[0], /offset:/);
  assert.match(calls[0], /prefers-reduced-motion/);

  const css = cssFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
  assert.match(css, /\[data-aos\]/, 'AOS styles missing from the built CSS');
  assert.match(html, /data-aos="/, 'no element in the page is animated');
});
