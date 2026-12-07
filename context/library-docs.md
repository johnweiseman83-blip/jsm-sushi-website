# Library docs

- **Vite** (dev dependency, 8.x): dev server and build. `base` is set per command in `vite.config.js`. Docs: https://vite.dev/guide/
- **AOS** (`aos` 2.3.x, the one runtime dependency): scroll animations, added in lesson 01-07. Import `AOS` and `aos/dist/aos.css` in `js/script.js`, call `AOS.init({ duration, offset })` once, mark elements with `data-aos="fade-up"` and similar. Docs: https://github.com/michalsnik/aos
- **Google Fonts:** Playfair Display and Plus Jakarta Sans, loaded by `<link>` in `index.html`.
- **GitHub Pages actions:** `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`.

**Preview port:** Vite serves on VPS `127.0.0.1:5173`; the PC tunnel forwards it to PC `127.0.0.1:5173`. If 5173 is taken on the PC, write the replacement port here.
