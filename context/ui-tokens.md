# UI tokens

The live values are the CSS variables at the top of `css/style.css`; `docs/design.md` explains them.

| Variable | Value | Use |
|---|---|---|
| `--primary-color` | `#b1454a` | brand red: logo block, mobile nav, accents |
| `--secondary-color` | `#121212` | main text |
| `--black-200` | `#020202` | deep text |
| `--black-300` | `#333333` | dark text |
| `--black-400` | `#1f1e31` | dark panels |
| `--black-500` | `#555555` | muted text |
| `--gray-100` | `#888888` | soft text, borders |
| `--color-white` | `#ffffff` | text on red |
| `--color-cream` | `#fff0de` | page background |
| `--font-display` | Playfair Display | headings, logo |
| `--font-body` | Plus Jakarta Sans | body, links, buttons |
| `--photo-radius` / `--photo-shadow` | `20px` / `0 12px 32px rgba(18, 18, 18, 0.18)` | rounded corners and soft shadow on every food photo |
| `--lightbox-backdrop` | `rgba(18, 18, 18, 0.85)` | dark backdrop behind the gallery lightbox |

3D colors and materials live in `js/three/palette.js` (keep in step with `docs/design.md`):

| Name | Value | Material (roughness / metalness) |
|---|---|---|
| rice | `#fff0de` (cream) | 0.95 / 0 |
| fish | `#ff7a66` (tuna coral), stripes `#ffd2c8` | 0.38 / 0.05 |
| chopstick wood / top | `#b5703c` / `#121212` | 0.6 / 0 |
| leaf | `#5b7f3a` | 0.8 / 0 |
| rice grain (ambience) | `#ffffff` | 0.95 / 0 |
