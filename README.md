# Portfolio

Personal portfolio of Siddhi Tiwari, a full stack developer and UI/UX designer. Live at [siddhitiwari.in](https://siddhitiwari.in).

## Stack
React 19 + Vite (JavaScript), plain CSS with CSS variables.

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
public/           Static files (chibi favicon, og-image.jpg for link previews)
scripts/          generate-favicon.mjs: npm run favicon
src/
  data/           All site content: edit text and projects here
  components/     One folder per section (.jsx + .css)
  lib/            The canvas embroidery engine, its motifs, and picture-to-stitches
  styles/         tokens.css (colors, fonts, spacing) and global.css
  assets/         Photo and resume.pdf
    projects/     Screenshots, named after the project's id in data/projects.js
    design/       Images for the Design section (hidden while empty)
```

To restyle the site, start with `src/styles/tokens.css`. The resume buttons open or download `src/assets/resume.pdf` (use a version without a phone number).

## Deploy (Cloudflare Pages)
- Build command: `npm run build`
- Output directory: `dist`

See [CLAUDE.md](CLAUDE.md) for project rules.
