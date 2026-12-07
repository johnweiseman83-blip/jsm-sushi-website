# UI rules

- Match the course design (`docs/design.md`); keep its colors unless one fails contrast.
- Page width caps at 1280 px, centered on the cream background.
- Two checked widths: 375 px (phone) and 1280 px (desktop). No sideways scroll at either.
- At 900 px and below the header links move into a dropdown behind the menu button. The button reports `aria-expanded`; Escape and choosing a link close it.
- Visible focus ring on every link and button (`:focus-visible`).
- Text stays readable: body copy at least 16 px.
- AOS animations (from lesson 01-07) must still show the content if they do not run.
