// Writes the finished page into index.html so visitors see it before any script runs.
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

const { render } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
let html = readFileSync('dist/index.html', 'utf8').replace('<!--app-->', () => render())
// Preload the two fonts used in the first view to avoid a late text swap.
const fonts = readdirSync('dist/assets').filter((f) => /(instrument-serif-latin-400-italic|hanken-grotesk-latin-wght-normal).*\.woff2$/.test(f))
html = html.replace('</title>', () => '</title>' + fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="./assets/${f}">`).join(''))
writeFileSync('dist/index.html', html)
rmSync('dist-ssr', { recursive: true })
console.log(`prerendered index.html (${(html.length / 1024).toFixed(0)} KB)`)
