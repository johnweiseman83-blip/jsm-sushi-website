# UI registry

Built blocks, so later work reuses rather than rebuilds. Each block is one file in `css/sections/`.

| Block | File | Notes |
|---|---|---|
| `header` | `header.css` | logo on red, links, search icon; `header__toggle` opens `header__menu--open` at 900 px and below; `z-index` keeps the dropdown above the page |
| `hero` | `hero.css` | red image column, headline, two links, testimonial |
| `about-us` | `about.css` | two images on white with a Learn More tab, mission copy |
| `popular-foods` | `popular.css` | category list (display only, no filtering), three cards, `--featured` card |
| `trending` | `trending.css` | two mirrored rows (`--sushi`, `--drinks`), Discover link between them |
| `subscribe` | `subscribe.css` | email form, `method="dialog"`, thank you text in `subscribe__message` |
| `footer` | `footer.css` | logo, section links, social icons (display only) |

Shared helpers in `css/style.css`: `.flex-center`, `.flex-between`, `.sr-only`, `.sushi__hide-scrollbar`, `.sushi__subtitle`, `.sushi__title`, `.sushi__description`.
