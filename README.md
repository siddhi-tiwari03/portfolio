# Portfolio

Personal portfolio of Siddhi Tiwari, a full stack developer and UI/UX designer. Live at [siddhitiwari.in](https://siddhitiwari.in).

## Stack
React 19 + Vite (JavaScript), plain CSS with CSS variables. No UI libraries, no router.

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Structure
```
index.html        Title, meta and Open Graph tags
public/           Static files (chibi favicon)
scripts/          generate-favicon.mjs: npm run favicon
src/
  data/           All site content: edit text and projects here
  components/     One folder per section (.jsx + .css)
  styles/         tokens.css (colors, fonts, spacing) and global.css
  assets/         Images
```

To restyle the site, start with `src/styles/tokens.css`. Search the repo for `TODO` to find content still to fill in. To show the resume download, add `src/assets/resume.pdf` (a version without a phone number).

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`

See [CLAUDE.md](CLAUDE.md) for project rules.
