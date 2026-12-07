# Progress tracker

**Now:** Milestone 2c built on branch `review/m2c-photos` (made from `review/m2b-3d`). Waiting for the auditor's check. Not pushed.

| Lesson | Feature | Status |
|---|---|---|
| 01-02 | Project setup | built, audited (milestone 1) |
| 01-03 | Header and navbar | built, audited (milestone 1) |
| 01-04 to 01-09 | hero, about, popular, animations, trending, subscribe and footer | built, audited (milestone 2) |
| 2b | Desktop 3D layer (R03, AC-12): hero nigiri and chopsticks, ambience | built, `npm test` passes; not yet seen in a browser |
| 2c | Commons photos, gallery and lightbox, credits, PR 2 fixes (hero fallback, AOS) | built, `npm test` passes; not yet seen in a browser |
| 01-10 | Deployment | Pages workflow written; goes live after the first merge |

**Tests:** 19 of 19 pass, including gallery order, photos in dist with a CREDITS.md row each, no `sushi-*.png` left, lightbox dialog, hero hidden by opacity, AOS visible until `.aos-ready`, and three.js only in its own lazy chunk, 2D hero picture kept, no network loads in `js/three/`, nigiri framed inside the hero camera at desktop column shapes.

**Next:** the auditor checks the photos, gallery and lightbox at 375 and 1280 px, reviews, then says when to push. Then milestone 3.
