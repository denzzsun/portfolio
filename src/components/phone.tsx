import { Play, Volume2, VolumeX } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { videoSources, type Clip } from '@/lib/content'
import { cn, media } from '@/lib/utils'
import { Mark } from './window'

const still = import.meta.env.VITE_PREVIEW === '1'

/** A phone that plays its video, muted, while it is on screen. Tapping turns the sound on. */
export function Phone({ clip, caption = true, n = 0, className }: { clip: Clip; caption?: boolean; n?: number; className?: string }) {
  const frame = useRef<HTMLButtonElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [load, setLoad] = useState(false)
  const [source, setSource] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(false)
  const src = videoSources(clip.id)[source]
  const usable = !still && !!src

  useEffect(() => {
    if (still) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !calm) { setLoad(true); video.current?.play().catch(() => {}) }
      if (!e.isIntersecting) video.current?.pause()
    }, { threshold: 0.6 })
    io.observe(frame.current!)
    // Only one phone has sound at a time
    const hush = (e: Event) => { if ((e as CustomEvent).detail !== clip.id && video.current) { video.current.muted = true; setSound(false) } }
    addEventListener('phone-sound', hush)
    return () => { io.disconnect(); removeEventListener('phone-sound', hush) }
  }, [clip.id])

  const tap = () => {
    if (!usable) return
    const v = video.current
    if (!v) { setLoad(true); return }
    if (v.paused) { void v.play().catch(() => {}); return }
    v.muted = sound
    if (!sound) { v.currentTime = 0; dispatchEvent(new CustomEvent('phone-sound', { detail: clip.id })) }
    setSound(!sound)
  }
  const fit = cn('absolute inset-0 size-full object-cover', clip.sideways && '-rotate-90 scale-[1.97]')
  return (
    <figure className={cn('reveal m-0', className)} style={{ '--n': n } as CSSProperties}>
      <button ref={frame} type="button" onClick={tap} disabled={!usable} aria-label={`${clip.name}: ${!playing ? 'play video' : sound ? 'turn sound off' : 'turn sound on'}`} className="phone group relative block w-full cursor-pointer disabled:cursor-default">
        <span className="relative block aspect-[9/17.500] overflow-hidden rounded-[clamp(20px,2.700vw,34px)] bg-[#c9d3e2]">
          <img src={media(`v-${clip.id}.webp`)} alt="" width={507} height={904} loading="lazy" decoding="async" className={fit} />
          {load && usable && (
            <video ref={video} key={src} src={src} className={fit} autoPlay muted loop playsInline preload="none" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => { setPlaying(false); setSource(source + 1) }} />
          )}
          {usable && (
            <span className={cn('absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-marker', sound && 'bg-marker')}>
              {!playing ? <Play className="ml-0.5 size-5 fill-ink" /> : sound ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
            </span>
          )}
        </span>
      </button>
      {caption && (
        <figcaption className="mt-4 text-center leading-tight">
          <Mark className="text-[clamp(1.300rem,2.200vw,1.700rem)]">{clip.name}</Mark>
          {clip.place && <span className="mt-1 block text-[17px]">[{clip.place}]</span>}
        </figcaption>
      )}
    </figure>
  )
}
