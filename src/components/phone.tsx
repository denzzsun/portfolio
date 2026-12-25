import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Clip } from '@/lib/content'
import { cn, media } from '@/lib/utils'
import { Mark } from './window'

/** A phone with a short silent loop while it is on screen. Tapping plays the full video with sound. */
export function Phone({
  clip,
  caption = true,
  n = 0,
  reveal = true,
  className,
}: {
  clip: Clip
  caption?: boolean
  n?: number
  reveal?: boolean
  className?: string
}) {
  const frame = useRef<HTMLDivElement>(null)
  const loop = useRef<HTMLVideoElement>(null)
  const full = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [open, setOpen] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const calm =
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!calm) {
            setNear(true)
            loop.current?.play().catch(() => {})
          }
        } else {
          loop.current?.pause()
          full.current?.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(frame.current!)

    // One video with sound at a time.
    const handleOther = (event: Event) => {
      if ((event as CustomEvent).detail !== clip.id) setOpen(false)
    }
    addEventListener('phone-open', handleOther)
    return () => {
      observer.disconnect()
      removeEventListener('phone-open', handleOther)
    }
  }, [clip.id])

  const start = () => {
    setFailed(false)
    setOpen(true)
    dispatchEvent(new CustomEvent('phone-open', { detail: clip.id }))
  }

  const fit = 'absolute inset-0 size-full object-cover'

  return (
    <figure className={cn('m-0', reveal && 'reveal', className)} style={{ '--n': n } as CSSProperties}>
      <div ref={frame} className="phone relative">
        <div className="phone-screen group relative aspect-[9/17.500] overflow-hidden rounded-[22px] bg-[#c9d3e2]">
          <img
            src={media(`v-${clip.id}.webp`)}
            alt=""
            width={507}
            height={904}
            loading="lazy"
            decoding="async"
            className={fit}
          />
          {near && !open && (
            <video
              ref={loop}
              src={media(`${clip.id}-loop.mp4`)}
              className={fit}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
            />
          )}
          {open ? (
            <>
              <video
                ref={full}
                src={media(`${clip.id}.mp4`)}
                className="absolute inset-0 size-full bg-ink object-contain"
                autoPlay
                controls
                playsInline
                onEnded={() => setOpen(false)}
                onError={() => {
                  setOpen(false)
                  setFailed(true)
                }}
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close video"
                className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white hover:bg-marker"
              >
                <X className="size-5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={start}
              aria-label={`Play ${clip.name} with sound`}
              className="absolute inset-0 cursor-pointer"
            >
              <span className="absolute bottom-2.5 right-2.5 grid size-9 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-marker">
                <Volume2 className="size-4.5" />
              </span>
            </button>
          )}
          {failed && (
            <p
              role="status"
              className="absolute inset-x-3 top-3 rounded-lg bg-white p-2.5 text-center text-[15px] leading-snug"
            >
              This video couldn't load. Tap to try again.
            </p>
          )}
        </div>
      </div>
      {caption && (
        <figcaption className="mt-4 text-center leading-tight">
          <Mark className="text-[1.300rem]">{clip.name}</Mark>
          {clip.place && <span className="mt-1 block text-[16px]">[{clip.place}]</span>}
        </figcaption>
      )}
    </figure>
  )
}

const arrow = 'absolute top-[calc(50%-34px)] z-10 grid size-12 cursor-pointer place-items-center rounded-full border-[1.500px] border-ink bg-white text-ink shadow-[0_10px_22px_-10px_#1f3c7099] transition-[background-color,opacity] hover:bg-marker disabled:pointer-events-none disabled:opacity-0'

/** One row of phones: four in view (two on a small screen). The rest slide in with the arrows, a swipe or a trackpad. */
export function Phones({ list, what, caption }: { list: Clip[]; what: string; caption?: boolean }) {
  const row = useRef<HTMLDivElement>(null)
  const [more, setMore] = useState({ left: false, right: list.length > 4 })
  useEffect(() => {
    const el = row.current!
    const check = () => {
      const left = el.scrollLeft > 8, right = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
      setMore((m) => (m.left === left && m.right === right ? m : { left, right }))
    }
    const ro = new ResizeObserver(check)
    ro.observe(el)
    el.addEventListener('scroll', check, { passive: true })
    return () => { ro.disconnect(); el.removeEventListener('scroll', check) }
  }, [])
  const slide = (way: 1 | -1) => row.current!.scrollBy({ left: way * row.current!.clientWidth * 0.9, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  return (
    <div className="videos reveal relative mx-auto mt-9 max-w-[320px] px-2 sm:max-w-[800px]">
      <div ref={row} role="group" aria-label={what} className="slider -mx-3 flex snap-x snap-mandatory scroll-px-3 gap-7 overflow-x-auto px-3 pb-6 pt-3 sm:gap-[5%]">
        {list.map((c) => <Phone key={c.id} clip={c} caption={caption} reveal={false} className="w-[calc((100%-28px)/2)] shrink-0 snap-start sm:w-[21.250%]" />)}
      </div>
      <button type="button" aria-label={`Previous ${what}`} disabled={!more.left} onClick={() => slide(-1)} className={cn(arrow, '-left-8 sm:-left-4 lg:-left-16')}><ChevronLeft className="size-6" /></button>
      <button type="button" aria-label={`More ${what}`} disabled={!more.right} onClick={() => slide(1)} className={cn(arrow, '-right-8 sm:-right-4 lg:-right-16')}><ChevronRight className="size-6" /></button>
    </div>
  )
}
