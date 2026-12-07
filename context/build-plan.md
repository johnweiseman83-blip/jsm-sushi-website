# Build plan

Tracer Bullet, three pull requests (spec 0027). Lesson by lesson detail is in `docs/scope/scope.md`.

1. **Milestone 1, thin thread (PR 1).** Context layout, Vite scaffold, assets, header and navigation (lessons 01-02, 01-03), Pages workflow, `npm test`. Branch `review/m1-thin-thread`.
2. **Milestone 2, the sections (PR 2).** Lessons 01-04 to 01-09: hero, about, popular, AOS animations, trending, subscribe and footer, then the phone layout. Tests grow with each section.
2b. **Milestone 2b, desktop 3D layer (R03, AC-12).** Branch `review/m2b-3d`: hero 3D nigiri and chopsticks plus ambience, vanilla `three`, lazy loaded, 2D fallback kept; built the way the Vanilla Three.js course teaches.
2c. **Milestone 2c, real photos and gallery.** Branch `review/m2c-photos`: 22 approved Wikimedia Commons photos (cropped with `sharp`, WebP plus JPEG) replace the food illustrations; gallery section with a `<dialog>` lightbox; `CREDITS.md`; PR 2 review fixes (hero photo fallback, AOS visible fallback).
3. **Milestone 3, finish (PR 4, docs only).** Lesson 01-10: build and preview checked locally, site live on Pages after PRs 1 to 3, README live link, `/sync`, known follow ups listed in `progress-tracker.md`. Branch `review/m3-finish`.

Each PR: the auditor verifies the preview, runs a fresh model review, opens the PR; the owner merges; merging deploys to Pages.
