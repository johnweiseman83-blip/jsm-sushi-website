# Design

Taken from the JS Mastery course design, followed closely (owner decision 2026-12-07). The CSS variables live in `css/style.css`.

## Colors

| Token | Hex | Role |
|---|---|---|
| Primary | `#b1454a` | brand red: logo block, mobile nav, buttons, accents |
| Secondary | `#121212` | main text |
| Black 200 / 300 / 400 / 500 | `#020202` / `#333333` / `#1f1e31` / `#555555` | darker text and panels |
| Gray 100 | `#888888` | soft text, borders |
| White | `#ffffff` | text on red |
| Cream | `#fff0de` | page background |

Contrast: white on primary is about 6.3 to 1 and secondary on cream is far above 4.5 to 1, so both pass WCAG AA for normal text. Gray 100 on cream is low (about 3 to 1): keep it for large text or decoration only.

## 3D look (desktop only, R03)

A soft, toy like model in the course palette, never a photo look. Hero: a tuna nigiri (cream rice capsule, coral fish slice with pale stripes draped over it) with dark tipped wooden chopsticks from the upper left, on the red image column, turning slowly and leaning a little toward the pointer. Ambience: a few white rice grains and green leaves drifting slowly upward, visible on the cream areas only. Light: soft ambient fill plus one sun like directional light, no shadows. Matte rice, slight sheen on the fish. Colors and material values: `js/three/palette.js` (listed in `context/ui-tokens.md`).

## Photos (milestone 2c)

Real food photos from Wikimedia Commons, credited in `CREDITS.md` (every outside photo needs a license row there before it ships). Style reference: the food photo pages of sushinest.com, for look only (never its photos, text, logo or name). Photos fill their frame (`object-fit: cover`) with 20 px rounded corners (`--photo-radius`) and a soft shadow (`--photo-shadow`); course colors and layout stay. Shapes: hero 6:5, about and cards 4:3, chips round, trending square, gallery mixed. Gallery: masonry columns with 8 px gaps; the lightbox shows the photo large on a dark backdrop (`--lightbox-backdrop`) with its dish name in Playfair Display.

## Fonts

- **Playfair Display** (400, 600, 700): logo and headings. Section titles 64 px, weight 600.
- **Plus Jakarta Sans** (400, 500, 600): body, links, buttons. Body 18 px, line height 36 px; nav links 16 px, weight 500, uppercase.

## Spacing and layout

- Page caps at 1280 px, centered.
- Common steps: 16, 20, 24, 32, 64 px. Header padding 20 px; nav link gap 40 px (24 px at 1100 px and below, now that Gallery is a fifth link); text blocks 32 px apart.
- Header: logo block and menu side by side in a 1 to 1.236 ratio.
- Breakpoints from the course: 1060, 1024, 900 (header menu becomes a dropdown), 750 and 550 px.
