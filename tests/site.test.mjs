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

// The JS file index.html loads first (its one module script).
function entryChunk() {
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(scripts.length, 1, 'expected one script in index.html');
  return toDistPath(scripts[0], dist);
}

// A three.js build always carries these warning prefixes.
const THREE_SIGNATURE = /THREE\.WebGLRenderer/;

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

test('three.js is not in the first JS chunk; it loads from its own dynamic chunk', () => {
  const entry = readFileSync(entryChunk(), 'utf8');
  assert.doesNotMatch(entry, THREE_SIGNATURE, 'three.js leaked into the first chunk');

  const threeChunks = jsFiles.filter((file) => THREE_SIGNATURE.test(readFileSync(file, 'utf8')));
  assert.equal(threeChunks.length, 1, 'expected three.js in exactly one separate chunk');
  const threeName = threeChunks[0].split('/').pop();
  assert.match(entry, new RegExp(`import\\(\`\\./${threeName.replace('.', '\\.')}\``), 'first chunk should load three.js with import()');

  // Nothing in the HTML may fetch it early (phones must never download it).
  assert.doesNotMatch(html, new RegExp(threeName.replace('.', '\\.')), 'index.html must not reference the three.js chunk');
});

test('the 3D modules make no network requests (no models, no textures)', () => {
  const dir = join(root, 'js', 'three');
  const files = readdirSync(dir).filter((name) => name.endsWith('.js'));
  assert.ok(files.length > 0, 'expected js/three modules');
  for (const name of files) {
    const code = readFileSync(join(dir, name), 'utf8');
    assert.doesNotMatch(code, /Loader\b|\bfetch\(|XMLHttpRequest|https?:\/\/|\.(?:glb|gltf|png|jpe?g|webp|hdr)\b/, `${name} must not load files`);
    assert.doesNotMatch(code, /lil-gui|OrbitControls/, `${name} must not ship tuning tools or orbit controls`);
  }
});

test('the 3D nigiri stays inside the hero camera view at desktop column shapes', async () => {
  const THREE = await import('three');
  const { createNigiri } = await import('../js/three/nigiri.js');
  const { createChopsticks } = await import('../js/three/chopsticks.js');
  const { HERO_CAMERA, HERO_ROOT_Y, HERO_BASE_TILT_X, heroScale } = await import('../js/three/layout.js');

  // Same set up as js/three/index.js and scene.js.
  const root = new THREE.Group();
  const nigiri = createNigiri();
  const chopsticks = createChopsticks();
  root.add(nigiri, chopsticks);
  root.position.set(0, HERO_ROOT_Y, 0);

  // Hero column width over height: about 0.55 at 1024 px wide, up to about 0.9 on short wide screens.
  for (const aspect of [0.5, 0.55, 0.7, 0.9, 1.1]) {
    root.scale.setScalar(heroScale(aspect));
    const camera = new THREE.PerspectiveCamera(HERO_CAMERA.fov, aspect, 0.1, 100);
    camera.position.set(0, 0, HERO_CAMERA.z);
    camera.lookAt(root.position); // index.js looks at the nigiri the same way
    camera.updateMatrixWorld();

    // Extremes of the turn and the pointer tilt (pointer adds up to 0.35 turn and 0.2 tilt).
    const t = HERO_BASE_TILT_X;
    for (const [tiltX, turnY, spin] of [[t - 0.2, -0.35, 0], [t + 0.2, 0.35, Math.PI / 2], [t, 0, Math.PI / 4], [t + 0.2, -0.35, Math.PI]]) {
      root.rotation.set(tiltX, turnY, 0);
      nigiri.rotation.y = spin;
      root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(nigiri);
      const left = new THREE.Vector3(box.min.x, box.min.y, box.max.z).project(camera).x;
      const right = new THREE.Vector3(box.max.x, box.min.y, box.max.z).project(camera).x;
      assert.ok(right - left >= 0.8, `nigiri too small at aspect ${aspect}: spans ${((right - left) * 50).toFixed(0)}% of the width`);
      for (const x of [box.min.x, box.max.x]) {
        for (const y of [box.min.y, box.max.y]) {
          for (const z of [box.min.z, box.max.z]) {
            const p = new THREE.Vector3(x, y, z).project(camera);
            assert.ok(Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1, `nigiri leaves the view at aspect ${aspect}: ${p.x.toFixed(2)}, ${p.y.toFixed(2)}`);
          }
        }
      }
    }
  }
});

test('the 2D hero picture stays in the built HTML as the fallback', () => {
  const heroImage = html.match(/<div class="hero__image">([\s\S]*?)<\/div>/);
  assert.ok(heroImage, 'hero picture area missing');
  assert.match(heroImage[1], /<img\b[^>]*src="[^"]*sushi-1[^"]*\.png"/, 'hero sushi picture missing');
  assert.doesNotMatch(html, /<canvas\b/, 'canvases are made by script on desktop only, never in the HTML');
});

test('AOS starts exactly once, with its styles in the build', () => {
  // The source calls AOS.init once.
  const source = readFileSync(join(root, 'js', 'script.js'), 'utf8');
  assert.equal(source.match(/\bAOS\.init\(/g)?.length ?? 0, 1, 'js/script.js should call AOS.init once');

  // In the first chunk (where script.js lives) that call is the only `.init({` and it carries the options.
  const js = readFileSync(entryChunk(), 'utf8');
  const calls = js.match(/\.init\(\{[^}]*\}/g) ?? [];
  assert.equal(calls.length, 1, `expected one AOS init call in the built JS, found ${calls.length}`);
  assert.match(calls[0], /duration:/);
  assert.match(calls[0], /offset:/);
  assert.match(calls[0], /prefers-reduced-motion/);

  const css = cssFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
  assert.match(css, /\[data-aos\]/, 'AOS styles missing from the built CSS');
  assert.match(html, /data-aos="/, 'no element in the page is animated');
});
