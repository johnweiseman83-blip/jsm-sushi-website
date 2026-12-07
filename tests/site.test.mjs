// Builds the site once, then checks the built output in dist/.
// Run with `npm test`. Uses only Node's built in test runner and Vite's build API.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const BASE = '/jsm-sushi-website/';

// The page sections, in course order, with the gallery (milestone 2c) between trending and subscribe.
const EXPECTED_SECTIONS = ['header', 'hero', 'about-us', 'popular-foods', 'trending', 'gallery', 'subscribe', 'footer'];

const sourceHtml = readFileSync(join(root, 'index.html'), 'utf8');

// Every photo name (without extension) the source page uses from assets/photos/.
function sourcePhotos() {
  return [...new Set([...sourceHtml.matchAll(/assets\/photos\/([a-z0-9-]+)\.(?:webp|jpe?g)/g)].map((match) => match[1]))];
}

// Every src, href and srcset URL in the built page.
function builtRefs() {
  const plain = [...html.matchAll(/\b(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  const sets = [...html.matchAll(/\bsrcset="([^"]+)"/g)].flatMap((match) =>
    match[1].split(',').map((part) => part.trim().split(/\s+/)[0]),
  );
  return [...plain, ...sets];
}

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

test('every local asset in index.html (src, href, srcset) resolves to a file in dist', () => {
  const local = builtRefs().filter(isLocal);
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
  const threeName = basename(threeChunks[0]); // works with Windows and POSIX paths alike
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

test('the 2D hero photo stays in the built HTML as the fallback', () => {
  const heroImage = html.match(/<div class="hero__image">([\s\S]*?)<\/div>/);
  assert.ok(heroImage, 'hero picture area missing');
  assert.match(heroImage[1], /<img\b[^>]*src="[^"]*hero-nigiri[^"]*\.jpg"/, 'hero photo missing');
  assert.match(heroImage[1], /<source\b[^>]*srcset="[^"]*hero-nigiri[^"]*\.webp"/, 'hero WebP source missing');
  assert.doesNotMatch(heroImage[1], /loading="lazy"/, 'the hero photo must not be lazy');
  assert.doesNotMatch(html, /<canvas\b/, 'canvases are made by script on desktop only, never in the HTML');
});

test('the hero photo is hidden with opacity, never visibility, so its alt text stays readable', () => {
  const heroCss = readFileSync(join(root, 'css', 'sections', 'hero.css'), 'utf8');
  const rule = heroCss.match(/\.hero--3d[^{]*\{([^}]*)\}/);
  assert.ok(rule, 'expected a .hero--3d rule');
  assert.match(rule[1], /opacity:\s*0/, 'the 3D state should fade the photo with opacity: 0');
  assert.doesNotMatch(heroCss, /visibility:\s*hidden|display:\s*none/, 'hero.css must not hide the photo from screen readers');
});

test('the hero photo hides only after the first 3D frame and comes back on stop, frame error or context loss', () => {
  const scene = readFileSync(join(root, 'js', 'three', 'scene.js'), 'utf8');
  const tick = scene.match(/function tick\(\) \{([\s\S]*?)\n  \}/);
  assert.ok(tick, 'expected the tick loop in scene.js');
  // The first frame hook (which adds hero--3d) runs after a render that did not throw.
  assert.ok(tick[1].indexOf('renderer.render') < tick[1].indexOf('onFirstFrame'), 'first frame hook must follow the render');
  assert.match(tick[1], /catch \(error\) \{\s*fail\(error\);\s*return;/, 'a frame error must fail and skip the first frame hook');
  assert.match(scene, /addEventListener\('webglcontextlost', onContextLost\)/, 'context loss must be handled');
  assert.match(scene, /const onContextLost = \(\) => fail\(/, 'context loss must run the failure path');

  const index = readFileSync(join(root, 'js', 'three', 'index.js'), 'utf8');
  assert.match(index, /classList\.add\('hero--3d'\)/);
  assert.match(index, /classList\.remove\('hero--3d'\)/, 'the hero teardown must bring the photo back');

  const script = readFileSync(join(root, 'js', 'script.js'), 'utf8');
  assert.match(script, /start3D\(\{ onFail: fail3D \}\)/, 'script.js must pass its failure handler to the 3D layer');
  assert.match(script, /function fail3D\([\s\S]*?end3D\(\)/, 'a 3D failure must run the full stop');
});

test('every assets/photos file used in the page is built into dist', () => {
  const photos = sourcePhotos();
  assert.ok(photos.length >= 20, `expected the page to use the photos, found ${photos.length}`);
  const built = readdirSync(join(dist, 'assets'));
  for (const name of photos) {
    for (const ext of ['webp', 'jpg']) {
      assert.ok(existsSync(join(root, 'assets', 'photos', `${name}.${ext}`)), `missing source file assets/photos/${name}.${ext}`);
      assert.ok(built.some((file) => file.startsWith(`${name}-`) && file.endsWith(`.${ext}`)), `${name}.${ext} is not in dist/assets`);
    }
  }
});

test('every photo in the page has a row in CREDITS.md', () => {
  const credits = readFileSync(join(root, 'CREDITS.md'), 'utf8');
  for (const name of sourcePhotos()) {
    const row = credits.split('\n').find((line) => line.startsWith('|') && line.includes(`assets/photos/${name}.`));
    assert.ok(row, `CREDITS.md has no row for assets/photos/${name}`);
    assert.match(row, /commons\.wikimedia\.org\/wiki\/File:/, `${name}: row needs the Commons source page`);
    assert.match(row, /CC0|CC BY|Public domain/i, `${name}: row needs a license`);
  }
});

test('no course food illustration (sushi-*.png) is left in index.html', () => {
  assert.doesNotMatch(sourceHtml, /sushi-\d+\.png/, 'swap every food illustration for its photo');
});

test('photos have width, height and lazy loading below the hero', () => {
  const imgs = [...sourceHtml.matchAll(/<img\b[^>]*assets\/photos\/[^>]*>/g)].map((match) => match[0]);
  assert.ok(imgs.length > 0);
  for (const img of imgs) {
    assert.match(img, /\bwidth="\d+"/, `img without width: ${img}`);
    assert.match(img, /\bheight="\d+"/, `img without height: ${img}`);
    if (!img.includes('hero-nigiri')) assert.match(img, /\bloading="lazy"/, `img below the hero should be lazy: ${img}`);
  }
});

test('the gallery lightbox is a dialog with a labelled close button and photo buttons', () => {
  const dialog = html.match(/<dialog\b[^>]*>([\s\S]*?)<\/dialog>/);
  assert.ok(dialog, 'expected a <dialog> lightbox');
  assert.match(dialog[0], /^<dialog\b[^>]*\baria-label="[^"]+"/, 'the dialog needs a name');
  assert.match(dialog[1], /<button\b[^>]*class="lightbox__close"[^>]*aria-label="[^"]+"/, 'close button needs a label');
  assert.match(dialog[1], /aria-label="Previous photo"/);
  assert.match(dialog[1], /aria-label="Next photo"/);

  const gallery = html.match(/<section class="gallery"[\s\S]*?<\/section>/)[0];
  const buttons = gallery.match(/<button class="gallery__button"/g) ?? [];
  assert.equal(buttons.length, 12, 'expected 12 gallery photo buttons');
  assert.match(html, /href="#gallery"[\s\S]*href="#gallery"/, 'header and footer menus should link to the gallery');
});

test('content stays visible when AOS cannot start', () => {
  // The hidden starting state applies only after AOS.init succeeded and added .aos-ready.
  const css = cssFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
  assert.match(css, /html:not\(\.aos-ready\) \[data-aos\]\{opacity:1!important;transform:none!important\}/,
    'built CSS must keep [data-aos] content visible until .aos-ready is set');

  const source = readFileSync(join(root, 'js', 'script.js'), 'utf8');
  assert.match(source, /try \{\s*AOS\.init\([\s\S]*?\);\s*document\.documentElement\.classList\.add\('aos-ready'\);\s*\} catch/,
    '.aos-ready must be added right after a successful AOS.init, inside the try');

  const js = readFileSync(entryChunk(), 'utf8');
  assert.ok(js.indexOf('aos-ready') > js.search(/\.init\(\{/), 'aos-ready must be set after AOS.init in the build');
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
