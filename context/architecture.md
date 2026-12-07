# Architecture

A static site. No backend, no database, no forms that send data.

| Path | Owns |
|---|---|
| `index.html` | the whole page, one semantic element per section |
| `css/style.css` | design tokens (CSS variables), base reset, shared helpers, section imports |
| `css/sections/*.css` | one stylesheet per section (`header.css` so far) |
| `js/script.js` | AOS setup (one `AOS.init`, off for reduced motion) and the mobile menu toggle |
| `assets/` | course images and icons; Vite fingerprints the ones the page uses (small SVGs get inlined) |
| `public/` | copied as is: `sushi.png` (favicon) |
| `vite.config.js` | `base` `/jsm-sushi-website/` for the build only; dev on `127.0.0.1:5173`, strict port |
| `tests/site.test.mjs` | builds with Vite's API, then checks `dist/` |
| `.github/workflows/pages.yml` | on push to `main`: `npm ci`, build, deploy `dist/` to Pages |

Asset paths in HTML are relative (`./assets/...`) so Vite resolves and rewrites them under the Pages base.
