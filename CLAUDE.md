# CLAUDE.md

## What this project is
Personal portfolio website of Siddhi Tiwari (siddhitiwari.in). A single-page site with these sections in order: Nav, Hero, Projects, Experience, Design (hidden while it has no images), Skills, About (includes Education), Contact (includes the footer).

## Stack
Currently React 19 + Vite with plain CSS. This describes the code as it is, not a limit: any library, framework or styling approach is fine, and so is any design direction.

## Folder structure
```
index.html            Title, meta description, Open Graph tags
404.html              Page-not-found page (entry: src/notFound.jsx)
vite.config.js        Builds both pages
public/               Static files served as-is (chibi favicon SVG + PNGs)
scripts/              generate-favicon.mjs (npm run favicon)
src/
  main.jsx            Entry point; imports the global styles
  App.jsx             Renders the sections in order
  data/               ALL site content (profile, projects, experience, design, skills, education)
  components/         One folder per section, each with a .jsx and a .css
                      (plus Stitch for embroidered motifs and text, Chibi for the character,
                      ErrorPage for 404/crash, Loader, BackToTop)
  lib/                stitch.js (canvas embroidery engine) and motifs.js (the flowers)
  styles/             tokens.css (colors, fonts, spacing, radius) and global.css (reset, base, helpers)
  assets/             Photo, resume.pdf, projects/ (screenshots), design/ (Design section images)
```

## How things work
- **The idea:** dyed cloth sewn with white thread, after chikankari, Lucknow's embroidery. Describes the current design; it is not a limit.
- **Embroidery:** `lib/stitch.js` turns shapes and text into a list of stitches, `Stitch/useSewing.js` paints them over time. The hero (`Hero/useClothSewing.js`) sews the name in Hindi, unpicks it, then sews it in English; a click sews a flower that unpicks itself. Reduced motion draws everything at once.
- **Loader:** a block prints a flower, a needle sews it, pink dye fills the screen and becomes the hero. Any key, tap or scroll skips it; reduced motion has no loader. The hero starts when it opens (`ready`).
- **Projects pile:** on large screens the project cloths are `position: sticky` and cover each other; `Projects.jsx` handles jumping and keyboard focus. A project with `steps` is taller than the screen, so it scrolls past instead of sticking.
- **Screenshots:** name the file after the project's id and put it in `src/assets/projects/`; a second one is the id plus `-2`, and a closer version for phones ends in `-phone`. Photos are never cropped by the CSS. Cards without one have no image area. No personal data in screenshots, no GitHub links on cards (private repos).
- **Design section:** a washing line. `Design/clothesline.js` moves it, `Design/clothRenderer.js` draws the cloths (plain WebGL), `lib/embroider.js` turns each picture into stitches. Images on a white background go in `src/assets/design/`, each with an entry (title, text, alt) in `data/design.js`; hidden while there are none. Without WebGL the plain pictures show.
- **Resume:** `src/assets/resume.pdf`. It must be a version without the phone number.
- **Link preview:** `public/og-image.jpg` (1200x630, a capture of the hero), used by the Open Graph tags in `index.html`.
- **Error pages:** `404.html` (unknown URLs) and `ErrorBoundary` (crashes) both use `ErrorPage`. Copy lives in `profile.errors`.
- **Site icon:** `npm run favicon` regenerates `public/favicon.svg` from the Chibi component; the PNG icons are re-rendered from it by hand.

## Rules
- **Content lives only in `src/data/`.** Components render data and contain no hard-coded copy. To change text, links or projects, edit the data files.
- **Accessible:** semantic HTML, alt text on images, visible keyboard focus, labelled sections and links.
- **No secrets in code.** No API keys, tokens or `.env` values committed. Do not put the owner's phone number anywhere on the site.
- **Never invent facts.** Leave anything unknown out of the site and tell the owner; no placeholder text on visible pages. Write “SchoolConnect360°” with the degree sign. Describe team work as shared team work.
- **Never `git push` or `git commit` unless the owner asks.**

## Commands
```
npm install       Install dependencies
npm run dev       Start the dev server (http://localhost:5173)
npm run build     Production build into dist/
npm run preview   Serve the production build locally
```

## Deployment
Hosted on Cloudflare (Pages), domain siddhitiwari.in.
- Build command: `npm run build`
- Output directory: `dist`
