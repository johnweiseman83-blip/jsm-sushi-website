# UI rules

- Match the course design (`docs/design.md`); keep its colors unless one fails contrast.
- Page width caps at 1280 px, centered on the cream background.
- Two checked widths: 375 px (phone) and 1280 px (desktop). No sideways scroll at either.
- At 900 px and below the header links move into a dropdown behind the menu button. The button reports `aria-expanded`; Escape and choosing a link close it.
- Visible focus ring on every link and button (`:focus-visible`).
- Text stays readable: body copy at least 16 px.
- AOS animations must still show the content if they do not run: the hidden start state applies only once `<html>` has `.aos-ready` (added after a successful `AOS.init`); AOS is off when the visitor asks for reduced motion.
- The subscribe form never sends or stores anything (`method="dialog"`, no `action`, no requests); it only shows a thank you.
- 3D only on desktop (1024 px and up, WebGL, no reduced motion request). It never blocks or covers content: canvases have `pointer-events: none` and `aria-hidden="true"`, and the page works the same without it.
- 3D renders are stylised models, never presented as real photos: no alt text or copy calls them photos.
- Food photos fill their frame (`object-fit: cover`) with rounded corners and a soft shadow; every outside photo needs a license row in `CREDITS.md` before it ships. Style reference sushinest.com/photos only: never copy its photos, text, logo or name.
- Decorative icons still carry a short `alt` (the test needs it) plus `aria-hidden="true"`, so they stay out of link names.
