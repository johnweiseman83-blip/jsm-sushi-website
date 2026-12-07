# Sushiman

A one page sushi landing site, built lesson by lesson while following the JS Mastery course "HTML and CSS Guide for Beginners: Creating a Sushi Themed Website".

**Live:** `https://johnweiseman83-blip.github.io/jsm-sushi-website/` (after the first merge to `main`).

## Run it

```bash
npm install
npm run dev     # http://127.0.0.1:5173
npm test        # builds the site and checks it
npm run build   # production build in dist/
```

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/pages.yml`).

## Credits

- **Design, images and icons:** [JS Mastery](https://jsmastery.com) (Adrian Hajdu). The files in `assets/` (except `assets/photos/`) and `public/sushi.png` come from the course's student assets in the instructor repository, [adrianhajdin/project_html_css_website](https://github.com/adrianhajdin/project_html_css_website). That repository has no license file; the assets are used here for learning, with credit, and stay the property of their owners.
- **Code:** written for this project from the course lessons.

## Photo credits

The food photos in `assets/photos/` come from [Wikimedia Commons](https://commons.wikimedia.org/) under CC BY, CC BY-SA and CC0 licenses. Each one is cropped and resized for this page. [CREDITS.md](CREDITS.md) lists every photo with its Commons file, author, license and source page.

To rebuild them: `npm run photos:download` (only the 22 approved files, into the git ignored `photos-raw/`), `npm run photos` (crop and compress into `assets/photos/`), then `npm run photos:credits` (rewrite `CREDITS.md`). Any new outside photo needs its license row before it ships.
