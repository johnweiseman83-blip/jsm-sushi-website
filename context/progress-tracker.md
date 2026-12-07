# Progress tracker

**Now:** Milestone 2b built on branch `review/m2b-3d` (made from `review/m2-sections`). Waiting for the auditor's check. Not pushed.

| Lesson | Feature | Status |
|---|---|---|
| 01-02 | Project setup | built, audited (milestone 1) |
| 01-03 | Header and navbar | built, audited (milestone 1) |
| 01-04 to 01-09 | hero, about, popular, animations, trending, subscribe and footer | built, audited (milestone 2) |
| 2b | Desktop 3D layer (R03, AC-12): hero nigiri and chopsticks, ambience | built, `npm test` passes; not yet seen in a browser |
| 01-10 | Deployment | Pages workflow written; goes live after the first merge |

**Tests:** 11 of 11 pass, including three.js only in its own lazy chunk, 2D hero picture kept, no network loads in `js/three/`, nigiri framed inside the hero camera at desktop column shapes.

**Next:** the auditor checks desktop (3D shows, no console errors) and phone (no canvas, flat design), reviews, opens the PR. Then milestone 3.
