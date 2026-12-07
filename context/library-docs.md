# Library docs

- **Vite** (dev dependency, 8.x): dev server and build. `base` is set per command in `vite.config.js`. Docs: https://vite.dev/guide/
- **AOS** (`aos` 2.3.x, the one runtime dependency): scroll animations, added in lesson 01-07. Import `AOS` and `aos/dist/aos.css` in `js/script.js`, call `AOS.init({ duration, offset })` once, mark elements with `data-aos="fade-up"` and similar. Docs: https://github.com/michalsnik/aos
- **three** (runtime dependency, 0.187.0 pinned by `package-lock.json`): vanilla Three.js only, no React Three Fiber or wrapper libraries. Loaded lazily from `js/three/index.js`. How to build with it: the Vanilla Three.js course chapters 02-02 to 02-04 (setup, structure, camera), 03-01 to 03-04 (transforms), 04-01 to 04-07 (meshes, geometry), 06-01 to 06-04 (lights), 07-01 to 07-03 (materials), in `briefs/sushi/library/vanilla-three-js-course/`. lil-gui (05-01 to 05-07) is for tuning while building only, never shipped. Docs: https://threejs.org/docs/
- **sharp** (dev dependency, 0.35.x): crops and compresses the Commons photos in `scripts/photos.mjs` (WebP and mozjpeg, quality 78). Docs: https://sharp.pixelplumbing.com/
- **Google Fonts:** Playfair Display and Plus Jakarta Sans, loaded by `<link>` in `index.html`.
- **GitHub Pages actions:** `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`.

**Preview port:** Vite serves on VPS `127.0.0.1:5173`; the PC tunnel forwards it to PC `127.0.0.1:5173`. If 5173 is taken on the PC, write the replacement port here.
