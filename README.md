# Sushiman

**Live:** https://johnweiseman83-blip.github.io/jsm-sushi-website/

A one page sushi landing site, the course project from JS Mastery's "HTML and CSS Guide for Beginners: Creating a Sushi Themed Website", rebuilt lesson by lesson inside Agent OS with Claude Code in the VS Code tab. It follows the course's sections, colors and fonts. It adds two extras: a desktop 3D layer made with vanilla Three.js (a turning nigiri in the hero and a few floating rice grains and leaves; phones get the flat design), and real Wikimedia Commons food photos with a gallery and lightbox.

## Run it

```bash
npm ci          # install the exact versions in package-lock.json
npm run dev     # dev server on http://127.0.0.1:5173
npm test        # builds the site and checks it
npm run build   # production build in dist/ (npm run preview serves it locally)
```

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/pages.yml`).

## Credits

- **Design, images and icons:** [JS Mastery](https://jsmastery.com) (Adrian Hajdu). The files in `assets/` (except `assets/photos/`) and `public/sushi.png` come from the course's student assets in the instructor repository, [adrianhajdin/project_html_css_website](https://github.com/adrianhajdin/project_html_css_website). That repository has no license file; the assets are used here for learning, with credit, and stay the property of their owners.
- **Code:** written for this project from the course lessons.

## Photo credits

21 food photos from [Wikimedia Commons](https://commons.wikimedia.org/) ship with the page, under CC BY, CC BY-SA and CC0 licenses. Each one is cropped and resized (24 image files in `assets/photos/`, since a few photos are used twice at different crops). [CREDITS.md](CREDITS.md) lists every file with its Commons source, author, license and source page.

To rebuild them: `npm run photos:download` (the 22 approved files, into the git ignored `photos-raw/`; the tuna nigiri pick is downloaded but not used), `npm run photos` (crop and compress into `assets/photos/`), then `npm run photos:credits` (rewrite `CREDITS.md`). Any new outside photo needs its license row before it ships.
