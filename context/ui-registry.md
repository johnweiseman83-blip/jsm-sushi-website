# UI registry

Built blocks, so later work reuses rather than rebuilds. Each block is one file in `css/sections/`.

| Block | File | Notes |
|---|---|---|
| `header` | `header.css` | logo on red, links, search icon; `header__toggle` opens `header__menu--open` at 900 px and below; `z-index` keeps the dropdown above the page |
| `hero` | `hero.css` | red image column, headline, two links, testimonial |
| `about-us` | `about.css` | two images on white with a Learn More tab, mission copy |
| `popular-foods` | `popular.css` | category list (display only, no filtering), three cards, `--featured` card |
| `trending` | `trending.css` | two mirrored rows (`--sushi`, `--drinks`), Discover link between them |
| `gallery` | `gallery.css` | masonry grid (CSS columns: 4, 3 at 1024 px, 2 at 750 px, 8 px gaps); each photo is a `gallery__button` opening the `lightbox` `<dialog>` (`js/gallery.js`): caption, close, prev and next, Escape, arrow keys, focus back to the photo |
| `subscribe` | `subscribe.css` | email form, `method="dialog"`, thank you text in `subscribe__message` |
| `footer` | `footer.css` | logo, section links, social icons (display only) |

3D components (desktop only, made by script):

| Component | Files | Notes |
|---|---|---|
| Hero 3D nigiri | `js/three/index.js` (`startHero`), `nigiri.js`, `chopsticks.js`, `layout.js`; CSS `.hero__canvas`, `.hero--3d` in `hero.css` | canvas over `.hero__image`; nigiri turns, pointer tilts gently; photo faded (opacity 0) after the first frame, back on stop, frame error or context loss |
| Ambience canvas | `js/three/ambience.js`, `index.js` (`startAmbience`); CSS `.ambience` in `style.css` | fixed, behind content (`z-index: -1`), 14 grains and 6 leaves drifting up |

Shared helpers in `css/style.css`: `.flex-center`, `.flex-between`, `.sr-only`, `.sushi__hide-scrollbar`, `.sushi__subtitle`, `.sushi__title`, `.sushi__description`.
