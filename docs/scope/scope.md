# Scope: Sushiman (jsm-sushi-website)

A one page sushi landing site built lesson by lesson from the JS Mastery HTML and CSS course, for the owner's portfolio.

**Build approach:** Tracer Bullet (one thin thread through code, preview, test, PR and Pages first, then each lesson thickens it).
**Workflow:** Alpha (after `/develop`, `/check verify` on the real page). Each PR also gets one fresh model `/check review`, as spec 0027 asks.

_These are recommendations to keep your build orderly, not requirements. Spec 0027 already settles the design for every lesson, so each feature goes straight to `/develop`. You decide when a feature is `done`._

## At a glance

| # | Feature | Phase | Status |
|---|---------|-------|--------|
| 1 | Project setup (01-02) | Milestone 1 | done |
| 2 | Header and navbar (01-03) | Milestone 1 | done |
| 3 | Hero section (01-04) | Milestone 2 | done |
| 4 | About us section (01-05) | Milestone 2 | done |
| 5 | Popular foods section (01-06) | Milestone 2 | done |
| 6 | Animations (01-07) | Milestone 2 | done |
| 7 | Trending section (01-08) | Milestone 2 | done |
| 8 | Newsletter and footer (01-09) | Milestone 2 | done |
| 10 | Desktop 3D layer (R03) | Milestone 2b | done |
| 11 | Real photos, gallery and credits | Milestone 2c | done |
| 9 | Deployment (01-10) | Milestone 3 | done |

## Milestone 1: thin thread

### 1. Project setup (01-02) · done
Vite project, course assets, main page and stylesheet with section imports switched off until built, live preview beside the editor.
**Done when:** `npm run dev` serves on `127.0.0.1:5173`, `npm test` builds and passes, the Pages workflow is in place.
- [x] Build it: `/develop project setup`
- [x] Verify it: `/check verify project setup` (auditor, PR 1)
Spec 0027 · code in `./`

### 2. Header and navbar (01-03) · done
Logo, section links and search icon on desktop; a menu button that opens the links on phones.
**Done when:** the header matches the course at 1280 px, and at 375 px the menu opens, closes and never causes sideways scroll.
- [x] Build it: `/develop header and navbar`
- [x] Verify it: `/check verify header and navbar` (auditor, PR 1)
Spec 0027 · code in `index.html`, `css/sections/header.css`, `js/script.js`

## Milestone 2: the sections

### 3. Hero section (01-04) · done
Sushi image, Japanese characters, headline, copy, two actions and a customer testimonial.
**Done when:** the hero sits after the header, wraps cleanly at phone width, and the test lists it second.
- [x] Build it: `/develop hero section`
- [x] Verify it: `/check verify hero section` (auditor, PR 2)
Spec 0027 · code in `index.html`, `css/sections/hero.css`

### 4. About us section (01-05) · done
Two sushi images, a Learn More button and the mission copy, with the shared text helpers.
**Done when:** the section follows the hero and stacks at phone width.
- [x] Build it: `/develop about us section`
- [x] Verify it: `/check verify about us section` (auditor, PR 2)
Spec 0027 · code in `index.html`, `css/sections/about.css`, text helpers in `css/style.css`

### 5. Popular foods section (01-06) · done
Category filters and food cards (image, name, rating, price) with one active card.
**Done when:** cards render as `article`s, the active card stands out, filters wrap or scroll on phones.
- [x] Build it: `/develop popular foods section` (categories are a display list; real filtering is not built and would need a decision first)
- [x] Verify it: `/check verify popular foods section` (auditor, PR 2)
Spec 0027 · code in `index.html`, `css/sections/popular.css`

### 6. Animations (01-07) · done
AOS scroll animations on header, hero, about and popular.
**Done when:** AOS starts once and the animations play after a hard reload; the test checks AOS starts once.
- [x] Build it: `/develop animations` (off for visitors who ask for reduced motion)
- [x] Verify it: `/check verify animations` (auditor, PR 2)
Spec 0027 · code in `js/script.js`, `data-aos` attributes in `index.html`

### 7. Trending section (01-08) · done
Paired trending sushi and trending drinks layouts with lists, images, arrows and a Discover control.
**Done when:** both halves render in course order and wrap at phone width.
- [x] Build it: `/develop trending section`
- [x] Verify it: `/check verify trending section` (auditor, PR 2)
Spec 0027 · code in `index.html`, `css/sections/trending.css`

### 8. Newsletter and footer (01-09) · done
Subscribe box (shows a message only, never sends an email anywhere) and the footer with links and social icons, then the phone layout pass.
**Done when:** all seven sections are present in order, and the page has no sideways scroll at 375 px.
- [x] Build it: `/develop newsletter and footer`
- [x] Verify it: `/check verify newsletter and footer` (includes the 375 px and 1280 px browser check) (auditor, PR 2)
Spec 0027 · code in `index.html`, `css/sections/subscribe.css`, `css/sections/footer.css`, `js/script.js`

## Milestone 2b: desktop 3D layer

### 10. Desktop 3D layer (R03) · done
Owner 2026-12-07: a vanilla Three.js turning nigiri with chopsticks in the hero and light floating ambience, desktop only, built the way the Vanilla Three.js course teaches.
**Done when:** desktop shows the 3D with no console errors; phones, reduced motion and no WebGL show the flat design with nothing missing; `three` loads only after the page (AC-12).
- [x] Build it: `/develop desktop 3D layer`
- [x] Verify it: `/check verify desktop 3D layer` (auditor, PR 2)
Spec 0027 · code in `js/three/`, gate in `js/script.js`

### 11. Real photos, gallery and credits · done
Owner 2026-12-07: 22 approved Wikimedia Commons photos replace the food illustrations; a masonry gallery with a dialog lightbox sits between Trending and Subscribe; every photo is credited.
**Done when:** every food picture is a credited photo (WebP plus JPEG, sized, lazy below the hero), the gallery and lightbox work by mouse and keyboard at 375 and 1280 px, and `npm test` checks photos, credits and the dialog.
- [x] Build it: `/develop real photos and gallery`
- [x] Verify it: `/check verify real photos and gallery` (auditor, PR 3)
Spec 0027 · code in `assets/photos/`, `scripts/photos*.mjs`, `css/sections/gallery.css`, `js/gallery.js`, `CREDITS.md`

## Milestone 3: finish

### 9. Deployment (01-10) · done
Production build checked locally, then live on GitHub Pages after the owner merges.
**Done when:** the live address shows the site with images and animations at both widths, and the README links it.
- [x] Build it: `/develop deployment` (`npm run build` and `npm run preview` checked locally; live on Pages; README links it)

## Legend

- **Status** `planned` → `in-progress` → `done`. The next step is the first unticked box.
- **Phase** follows the three pull requests in spec 0027.
- Atomic build tasks live in the spec's build plan, not here.
