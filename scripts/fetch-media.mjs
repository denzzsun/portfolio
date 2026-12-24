// Pulls the full-quality photos and videos from the current Canva site into public/media.
// Safe to re-run: anything already saved is skipped. Usage: npm run media
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'

const { site: canva, images, videos, logos } = JSON.parse(readFileSync('src/lib/media.json', 'utf8'))
const site = process.env.MEDIA_SITE ?? canva
const out = 'public/media'
const tmp = mkdtempSync(path.join(tmpdir(), 'media-'))
const stampFile = path.join(out, '.originals.json')
mkdirSync(out, { recursive: true })
const done = new Set(existsSync(stampFile) ? JSON.parse(readFileSync(stampFile, 'utf8')) : [])
const ff = (...a) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...a])

async function download(url, ext) {
  const res = await fetch(url, { signal: AbortSignal.timeout(180_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const file = path.join(tmp, `${Math.random().toString(36).slice(2)}.${ext}`)
  writeFileSync(file, Buffer.from(await res.arrayBuffer()))
  return file
}
const jobs = []
const add = (name, run) => done.has(name) || jobs.push([name, run])

for (const [name, file] of Object.entries(images))
  add(`${name}.webp`, async () => {
    const src = await download(`${site}_assets/media/${file}`, file.split('.').pop())
    await sharp(src).rotate().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 82 }).toFile(path.join(out, `${name}.webp`))
  })
for (const [name, file] of Object.entries(logos))
  add(`l-${name}.webp`, async () => {
    const src = await download(`${site}_assets/media/${file}`, 'png')
    const flat = await sharp(src).flatten({ background: '#fff' }).toBuffer()
    await sharp(flat).trim({ background: '#fff', threshold: 24 }).resize({ width: 400, withoutEnlargement: true }).webp({ quality: 90 }).toFile(path.join(out, `l-${name}.webp`))
  })
for (const [name, [video, poster]] of Object.entries(videos)) {
  add(`v-${name}.webp`, async () => {
    const src = await download(`${site}_assets/video/${poster}.jpg`, 'jpg')
    await sharp(src).resize({ width: 540 }).webp({ quality: 78 }).toFile(path.join(out, `v-${name}.webp`))
  })
  add(`${name}.mp4`, async () => {
    const src = await download(`${site}_assets/video/${video}.mp4`, 'mp4')
    const dest = path.join(out, `${name}.mp4`)
    // Move the index to the front so playback starts before the whole file arrives.
    ff('-i', src, '-c', 'copy', '-movflags', '+faststart', `${dest}.part.mp4`)
    renameSync(`${dest}.part.mp4`, dest)
  })
}

const failed = []
async function worker() {
  for (let job; (job = jobs.shift()); ) {
    const [name, run] = job
    try { await run(); done.add(name); console.log('saved', name) }
    catch (e) { failed.push(name); console.warn('could not save', name, '-', e.message) }
  }
}
await Promise.all(Array.from({ length: 4 }, worker))
writeFileSync(stampFile, JSON.stringify([...done]))
if (failed.length) {
  console.error(`\n${failed.length} file(s) could not be fetched from ${site}. Run "npm run media" again while the Canva site is online.`)
  process.exit(process.env.MEDIA_OPTIONAL ? 0 : 1)
}
