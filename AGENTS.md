# Sushiman (jsm-sushi-website)

A one page sushi landing site, built lesson by lesson from the JS Mastery course "HTML and CSS Guide for Beginners". Design and images are JS Mastery's (credited in `README.md`); the code is written fresh from the lessons.

## Stack

- **Language / Runtime**: plain HTML, CSS and JavaScript; Node 24 for tooling
- **Framework**: none; Vite is the dev server and build tool
- **Key dependencies**: `aos` (scroll animations), `three` (vanilla Three.js desktop 3D layer, lazy loaded; see `context/code-standards.md`), `vite` and `sharp` (dev only; `sharp` crops the photos)
- **Package manager**: npm
- **Host**: GitHub Pages, built by `.github/workflows/pages.yml` on push to `main`; live at https://johnweiseman83-blip.github.io/jsm-sushi-website/

## Build approach

**Tracer Bullet**: one thin thread through every layer first (code, preview, test, PR, Pages), then each lesson thickens it.

## Commands

```bash
npm ci           # install (exact lockfile versions)
npm run dev      # dev server on http://127.0.0.1:5173 (strict port)
npm run build    # production build into dist/ with base /jsm-sushi-website/
npm test         # builds, then checks dist/ (tests/site.test.mjs)
npm run photos:download  # the approved Commons photos into git ignored photos-raw/
npm run photos   # crop and compress into assets/photos/ (sharp)
npm run photos:credits   # rewrite CREDITS.md from the photo list
```

## Specs

Stored in `docs/specs/`. The governing spec is 0027 in the Agent OS Live vault (see `docs/specs/README.md`).

## Rules

- Follow the course closely: same sections, order, colors and fonts (`docs/design.md`). Write the code yourself from the lessons; never copy the instructor's source files wholesale.
- One stylesheet per section in `css/sections/`, imported by `css/style.css`. Keep the import commented out until that lesson is built.
- BEM class names (`block__element--modifier`), one block per section.
- Colors and fonts only through the CSS variables in `css/style.css`.
- Semantic HTML: `header`, `nav`, `section`, `article`, `footer`. Every `img` has non empty `alt`; every link and button has a name.
- Must work at 375 px and 1280 px with no sideways scroll.
- When a section lands, add it to `EXPECTED_SECTIONS` in `tests/site.test.mjs`. `npm test` passes before every commit.
- Every outside photo needs a license row in `CREDITS.md` (made by `npm run photos:credits`) before it ships.
- No key, token or password anywhere in the repo.

## Git

- integration: on
- branch prefix: `review/`
- commit: small plain commits on the branch; never commit to or push `main`. Push only when the auditor says so. PRs are opened from the PC.

## Agent skills

The nine workflow skills live in `~/.claude/skills/` on the VPS: `audit`, `scope`, `architect`, `develop`, `check`, `test`, `debug`, `document`, `sync`.

## Context files

- [context/](context/) holds the nine context files (overview, build plan, architecture, standards, library docs, UI rules, tokens, registry, progress).

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
