# CLAUDE.md

## What this project is
Personal portfolio website of Siddhi Tiwari (siddhitiwari.in). A single-page site with these sections in order: Navbar, Hero, About, Experience, Projects, Skills, Education, Contact, Footer.

The structure is done; the visual design is being applied separately, so keep markup clean, semantic and easy to restyle.

## Stack
- React 19 + Vite, JavaScript (no TypeScript)
- Plain CSS with CSS variables (no Tailwind, no UI libraries, no router)
- Runtime dependencies: `react` and `react-dom` only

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
  data/               ALL site content (profile, experience, projects, skills, education)
  components/         One folder per section, each with a .jsx and a .css
                      (plus Loader, Peeker and Chibi for the character, ErrorPage for 404/crash)
  styles/             tokens.css (colors, fonts, spacing, radius) and global.css (reset, base, helpers)
  assets/             Images and other bundled assets (empty for now)
```

## Design
- **Palette (pastels):** background `#F7F5FF`, secondary `#E7DEFF`, accent `#C8B6F0`, highlight `#A8B8E8`, text `#33334D`. Darker tints for hover and small text live in `tokens.css`.
- **Fonts:** Fredoka for headings, DM Sans for body (loaded from Google Fonts in `index.html`).
- **Hover states never move buttons or links.** No translate, scale or shadow pop on hover. Hover only darkens the color (and only on devices that can hover; `:active` gives the same feedback on touch). The one deliberate exception is the hanging ID card, which swings when the mouse moves across it (`components/Hero/useSwing.js`).
- **Phones must look as good as desktop.** Check 390px-wide screens for every change: no horizontal scroll, nothing cramped, the corner chibi not covering important text.
- Keep it clean and specific; avoid generic "AI template" patterns (gradient blobs, glassmorphism, all-caps eyebrow labels on every heading, emoji decoration).
- **Soft blue (`#A8B8E8`) must stay visible:** lanyard straps, the "Get in touch" button, Resume pill, timeline dots, loader hole rim, text selection.
- **Intro sequence:** `Loader` (chibi peeks out of a hole, looks around, climbs up, ducks back in) fades out while the Hero's two-strap lanyard ID card drops in and `Peeker` pops up from under the bottom-LEFT edge of the screen. The peeker only blinks and follows the cursor with her eyes; she has no hover/click behaviour and never blocks clicks. The character is the SVG in `components/Chibi/` (anime chibi style, line art + cel shading; moods `happy` and `oops`). Reduced-motion users skip the loader and all swinging.
- **Error pages:** `404.html` (Cloudflare Pages serves it for unknown URLs; without it, Pages would serve the homepage for every bad link) and `ErrorBoundary` (shown if the site crashes) both use `ErrorPage` with the worried chibi. Copy lives in `profile.errors`.
- **Site icon = the chibi's head.** After changing the chibi or its colors, run `npm run favicon` to regenerate `public/favicon.svg` (the PNGs `favicon-96.png` and `apple-touch-icon.png` were rendered from it and need re-rendering too).
- **Background:** a fine paper grain across the whole site (`--texture-grain` on `body`). The Hero has quiet editorial artwork behind it (`components/Hero/HeroArt.jsx`): generated topographic contour lines (`contours.js`) off the right edge and lower-left corner, three faint paper cutouts in the existing palette (lavender cut circle behind the ID card, dusty-blue arch off the right edge, pale-pink cut circle top-left), and two tiny halftone patches. Rules: nothing behind the heading, text or buttons; no doodles, icons, stars, sparkles or blobs (the owner found those childish); keep it nearly invisible at first glance.
- **Resume:** put the PDF at `src/assets/resume.pdf`; the navbar "Resume" pill and the Hero "Download resume" button appear automatically. It must be a version **without the phone number**.

## Rules
- **Content lives only in `src/data/`.** Components render data and contain no hard-coded copy. To change text, links or projects, edit the data files.
- **Styling goes through `src/styles/tokens.css`.** Use the CSS variables; do not hard-code colors, fonts, spacing or radii in component CSS.
- **No new dependencies without asking the owner first.**
- **Mobile-first.** Base styles are for small screens; add `min-width` media queries for larger ones.
- **Accessible:** semantic HTML, alt text on images, visible keyboard focus, labelled sections and links.
- **No secrets in code.** No API keys, tokens or `.env` values committed. Do not put the owner's phone number anywhere on the site.
- **Never invent facts.** Anything unknown is a clearly marked placeholder such as `TODO: add description`. Describe team work as shared team work.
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
