// Writes the finished page into index.html so visitors see it before any script runs.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
let html = readFileSync('dist/index.html', 'utf8').replace('<!--app-->', () => render())
// Preload the two fonts used in the first view to avoid a late text swap.
const fonts = readdirSync('dist/assets').filter((f) => /(instrument-serif-latin-400-italic|hanken-grotesk-latin-wght-normal).*\.woff2$/.test(f))
html = html.replace('</title>', () => '</title>' + fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/${f}">`).join(''))
// Inline the small stylesheet so the first paint does not wait on another request.
const css = html.match(/<link rel="stylesheet"[^>]*href="\.\/assets\/([^"]+\.css)"[^>]*>/)
if (css) {
  const styles = readFileSync(path.join('dist/assets', css[1]), 'utf8').replaceAll('url(./', 'url(./assets/')
  html = html.replace(css[0], () => `<style>${styles}</style>`)
  rmSync(path.join('dist/assets', css[1]))
}
// Link previews need the picture's full web address. Set this once the site has one, e.g. https://example.com
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '')
html = html.replace('content="./og.png"', () => `content="${siteUrl}/og.png"`)
writeFileSync('dist/index.html', html)
rmSync('dist-ssr', { recursive: true })
console.log(`prerendered index.html (${(html.length / 1024).toFixed(0)} KB)`)
