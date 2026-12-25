import { Volume2, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Clip } from '@/lib/content'
import { cn, media } from '@/lib/utils'
import { Mark } from './window'

/** A phone with a short silent loop while it is on screen. Tapping plays the full video with sound. */
export function Phone({
  clip,
  caption = true,
  n = 0,
  className,
}: {
  clip: Clip
  caption?: boolean
  n?: number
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
    <figure className={cn('reveal m-0', className)} style={{ '--n': n } as CSSProperties}>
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

/** Four phones side by side; anything beyond that waits behind a button. */
export function Phones({ list, what }: { list: Clip[]; what: string }) {
  const [all, setAll] = useState(false)
  const extra = list.length - 4

  return (
    <div className="mt-12">
      <div className="mx-auto grid max-w-[320px] grid-cols-2 gap-x-7 gap-y-9 px-2 sm:max-w-[800px] sm:grid-cols-4 sm:gap-x-[5%]">
        {(all ? list : list.slice(0, 4)).map((clip, index) => (
          <Phone key={clip.id} clip={clip} n={index % 4} />
        ))}
      </div>
      {extra > 0 && (
        <p className="mt-10 text-center">
          <button
            type="button"
            aria-expanded={all}
            onClick={() => setAll(!all)}
            className="min-h-12 cursor-pointer rounded-full border-[1.500px] border-ink bg-white px-7 text-[17px] font-semibold transition-colors hover:bg-marker"
          >
            {all ? 'Show fewer' : `Show ${extra} more ${what}`}
          </button>
        </p>
      )}
    </div>
  )
}
