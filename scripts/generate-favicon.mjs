// Renders the Chibi component's head into public/favicon.svg, so the site icon
// (browser tab, search results, navbar) always matches the character.
// Run after changing the chibi or its colors:  npm run favicon
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const root = fileURLToPath(new URL('..', import.meta.url))
const server = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
})

try {
  const { default: Chibi, CHIBI_HEAD_VIEWBOX } = await server.ssrLoadModule('/src/components/Chibi/Chibi.jsx')

  let svg = renderToStaticMarkup(createElement(Chibi, { viewBox: CHIBI_HEAD_VIEWBOX }))

  // Color variables from tokens.css, and the character's styles.
  const tokens = readFileSync(`${root}src/styles/tokens.css`, 'utf8')
  const vars = tokens.match(/--(palette|chibi)-[\w-]+:[^;]+;/g).join('\n  ')
  const chibiCss = readFileSync(`${root}src/components/Chibi/Chibi.css`, 'utf8')
  const style = `<style>:root {\n  ${vars}\n}\n${chibiCss}\n* { animation: none !important; transition: none !important; }</style>`

  // Soft lavender disc behind her head so she reads on light and dark tabs.
  const disc = '<circle cx="100" cy="88" r="74" fill="#e7deff"/>'

  svg = svg
    .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" ')
    .replace(/aria-hidden="true" focusable="false"/, '')
    .replace(/(<svg[^>]*>)/, `$1${style}${disc}`)

  writeFileSync(`${root}public/favicon.svg`, `${svg}\n`)
  console.log('Wrote public/favicon.svg')
} finally {
  await server.close()
}
