# Code standards

- **HTML:** semantic elements; one `header`, `section` or `footer` per page section, its first class is the BEM block name (the test reads it). Every `img` has meaningful `alt` and `width`/`height`. Icon only buttons get an `aria-label`.
- **CSS:** BEM names; one block per file in `css/sections/`; colors and fonts only through variables; mobile rules in a `@media` block at the end of the section file.
- **JS:** plain ES modules, no framework. Guard each feature with an element check so a missing section never throws.
- **Tests:** `npm test` (Node's built in runner). Grow `EXPECTED_SECTIONS` with each lesson. Must pass before each commit.
- **Commits:** small, plain messages, on a `review/` branch. Never on `main`; never push until the auditor says so.
- **Secrets:** none in the repo, ever.
