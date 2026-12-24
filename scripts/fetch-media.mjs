// Saves the full videos from the Canva site into public/media, so the site no longer needs Canva.
// Photos, covers and logos are already in the project. Safe to re-run. Usage: npm run media (needs ffmpeg)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

const { site: canva, videos } = JSON.parse(readFileSync('src/lib/media.json', 'utf8'))
const site = process.env.MEDIA_SITE ?? canva
const out = 'public/media'
const tmp = mkdtempSync(path.join(tmpdir(), 'media-'))
mkdirSync(out, { recursive: true })
const jobs = Object.entries(videos).filter(([name]) => !existsSync(path.join(out, `${name}.mp4`)))
const failed = []
async function worker() {
  for (let job; (job = jobs.shift()); ) {
    const [name, file] = job
    try {
      const res = await fetch(`${site}_assets/video/${file}.mp4`, { signal: AbortSignal.timeout(180_000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const src = path.join(tmp, `${name}.mp4`), dest = path.join(out, `${name}.mp4`)
      writeFileSync(src, Buffer.from(await res.arrayBuffer()))
      // Move the index to the front so playback starts before the whole file arrives.
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-c', 'copy', '-movflags', '+faststart', `${dest}.part.mp4`])
      renameSync(`${dest}.part.mp4`, dest)
      console.log('saved', name)
    } catch (e) { failed.push(name); console.warn('could not save', name, '-', e.message) }
  }
}
await Promise.all(Array.from({ length: 4 }, worker))
if (failed.length) {
  console.error(`\n${failed.length} video(s) could not be fetched from ${site}. Run "npm run media" again while the Canva site is online.`)
  process.exit(process.env.MEDIA_OPTIONAL ? 0 : 1)
}
