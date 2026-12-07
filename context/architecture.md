# Architecture

A static site. No backend, no database, no forms that send data.

| Path | Owns |
|---|---|
| `index.html` | the whole page, one semantic element per section |
| `css/style.css` | design tokens (CSS variables), base reset, shared helpers, section imports |
| `css/sections/*.css` | one stylesheet per section (header, hero, about, popular, trending, gallery, subscribe, footer) |
| `js/script.js` | AOS setup (one `AOS.init` in a try, then `.aos-ready`), the gallery start (`js/gallery.js`), the 3D gate, the subscribe form and the mobile menu toggle |
| `js/three/` | the desktop 3D layer: `index.js` (starts and stops both layers), `scene.js` (scene, camera, renderer, loop, resize, pause, dispose, lights), `nigiri.js`, `chopsticks.js`, `ambience.js`, `palette.js` (3D colors and materials), `layout.js` (hero framing) |
| `assets/` | course images and icons; Vite fingerprints the ones the page uses (small SVGs get inlined) |
| `assets/photos/` | the Commons food photos (WebP plus JPEG), made by `scripts/photos.mjs` from the git ignored `photos-raw/`; never inlined (`assetsInlineLimit`); each has a `CREDITS.md` row (`scripts/photos-credits.mjs`) |
| `public/` | copied as is: `sushi.png` (favicon) |
| `vite.config.js` | `base` `/jsm-sushi-website/` for the build only; dev on `127.0.0.1:5173`, strict port |
| `tests/site.test.mjs` | builds with Vite's API, then checks `dist/` |
| `.github/workflows/pages.yml` | on push to `main`: `npm ci`, build, deploy `dist/` to Pages |

**3D gate:** `js/script.js` starts 3D only when `(min-width: 1024px)` matches, WebGL works and reduced motion is not asked for; after `load` and an idle moment it runs `import('./three/index.js')`, so `three` is its own chunk and never in the first one. Canvases are made by script, never in the HTML. The hero photo is faded out (`.hero--3d`, opacity 0) only after the first 3D frame; a frame error or `webglcontextlost` calls `onFail`, which runs the full stop and brings the photo back for the rest of the visit. Leaving desktop width or turning on reduced motion stops 3D and frees it.

Asset paths in HTML are relative (`./assets/...`) so Vite resolves and rewrites them under the Pages base.
