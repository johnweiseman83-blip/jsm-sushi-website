# Progress tracker

**Now:** Project done (2026-12-07). PRs 1 to 3 are merged and the site is live at https://johnweiseman83-blip.github.io/jsm-sushi-website/. Milestone 3 (lesson 01-10, docs only) is on branch `review/m3-finish`.

| Lesson | Feature | Status |
|---|---|---|
| 01-02 | Project setup | done, audited (PR 1) |
| 01-03 | Header and navbar | done, audited (PR 1) |
| 01-04 to 01-09 | hero, about, popular, animations, trending, subscribe and footer | done, audited (PR 2) |
| 2b | Desktop 3D layer (R03, AC-12): hero nigiri and chopsticks, ambience | done, audited (PR 2) |
| 2c | Commons photos (21 ship), gallery and lightbox, credits, PR 2 fixes (hero fallback, AOS) | done, audited (PR 3) |
| 01-10 | Deployment | done: production build and `npm run preview` checked locally; GitHub Pages deploys on merge to `main`; README links the live site |

**Tests:** 19 of 19 pass: section order (gallery included), assets and CSS urls in dist, alt text, in page links, the form never sends, three.js only in its own lazy chunk, no network loads in `js/three/`, nigiri framed in the hero camera, hero photo kept and hidden by opacity only after the first 3D frame, photos in dist with a CREDITS.md row each, no `sushi-*.png` left, width, height and lazy on photos, lightbox dialog, AOS visible until `.aos-ready`, AOS starts once.

## Known follow ups (logged review findings not fixed)

Reviews live in the Agent OS Live vault, `docs/reviews/`. None is High; all are optional polish.

From `2026-12-07-jsm-sushi-pr1.md`:
- Medium: the Pages workflow never runs `npm test` and has no `pull_request` trigger.
- Medium: the alt rule bans `alt=""`; decorative icons use a short alt plus `aria-hidden="true"` instead.
- Low: the search icon reads "Search" but does nothing.
- Low: the menu button announces its state twice (changing `aria-label` plus `aria-expanded`).
- Low: no click outside to close the menu; `scroll-behavior: smooth` has no reduced motion guard.
- Low: `pages: write` and `id-token: write` are workflow wide, not only on the deploy job.
- Low: the base path is written in both `vite.config.js` and the test.
- Low: `.gitignore` has no `.env*` or `*.log`; Node 24 is not pinned (`engines` or `.nvmrc`).

From `2026-12-07-jsm-sushi-pr2.md`:
- Medium 3: no runtime test of `start3D` and stop or of the gate, and CI does not run the tests.
- Medium 4: the full screen ambience canvas renders every frame (antialias, pixel ratio up to 2).
- Low 1: a failure inside `createStage` can leave an empty canvas in the page.
- Low 2 (partly fixed): runtime failures now stop 3D for the visit, but a failed import or start is still retried on each media change.
- Low 3: AOS reads reduced motion only at start.
- Low 4: the WebGL probe makes a throwaway context on each check.
- Low 5: the pixel ratio is read once.
- Low 7: the AOS test reads minified output.

From `2026-12-07-jsm-sushi-pr3.md`:
- M1 (partly fixed): the footer credit link now resolves because CREDITS.md is on `main`, but no credits page ships with the site itself.
- M2: tests check source text and markup, not lightbox, hero restore or credits behaviour; credits rows are not compared with `SOURCES`.
- L1: the download script does not compare Commons metadata with the recorded author and license.
- L2: the download script's header comment names only `upload.wikimedia.org`; redirects are not checked again.
- L4: the lightbox reuses the 900 px grid file and shows no author.
- L5: gallery button names are long alt sentences.
- L6: the page still scrolls behind the open lightbox.
- L7: a drag from the photo onto the backdrop closes the lightbox.
- L8: one size per photo, no `srcset` or `sizes`.
- L9: the hero fade can replay on load once `.aos-ready` is set.

Fixed along the way: PR 1 anchors test; PR 2 Medium 1 and 2 and Low 6; PR 3 L3 (README now says 21 photos ship).
