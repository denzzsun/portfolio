import { Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Clip } from '@/lib/content'
import { media } from '@/lib/utils'

export function VideoRingCard({
  clip,
  index,
  total,
  active,
  onPlay,
  delay = 0,
}: {
  clip: Clip
  index: number
  total: number
  active: boolean
  onPlay: (clip: Clip) => void
  delay?: number
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(true)
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const connection = (navigator as { connection?: { saveData?: boolean } }).connection
    const sync = () => setCalm(query.matches || Boolean(connection?.saveData))
    sync()
    query.addEventListener('change', sync)

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.2,
    })
    if (rootRef.current) observer.observe(rootRef.current)

    return () => {
      query.removeEventListener('change', sync)
      observer.disconnect()
    }
  }, [])

  const showVideo = active && inView && !calm

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (showVideo) video.play().catch(() => {})
  }, [showVideo, clip.id])

  const number = String(index + 1).padStart(2, '0')

  return (
    <div
      ref={rootRef}
      className="artifact group relative h-full w-full overflow-hidden rounded-card border-[1.5px] border-ink bg-[#c9d4e4] text-ink shadow-card"
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      <img
        src={media(`v-${clip.id}.webp`)}
        alt=""
        width={214}
        height={372}
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      {showVideo && (
        <video
          key={clip.id}
          ref={videoRef}
          src={media(`${clip.id}-loop.mp4`)}
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
        />
      )}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
        <span className="pixel rounded-full bg-white/90 px-2 pt-0.5 text-[16px] uppercase leading-none tracking-[.05em] text-ink">
          {number} / {String(total).padStart(2, '0')}
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-ink/80 px-2 py-1 text-[9px] font-semibold uppercase tracking-[.12em] text-white">
          <span className="size-1.5 rounded-full bg-[#ff6156]" />
          {showVideo ? 'muted' : 'clip'}
        </span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/55 to-transparent px-3.5 pb-3.5 pt-16 text-white">
        <p className="text-[15px] font-semibold leading-[1.1] tracking-[-.02em]">{clip.name}</p>
        {clip.place && (
          <p className="mt-1 text-[10px] uppercase tracking-[.09em] text-white/70">{clip.place}</p>
        )}
      </div>
      {(active || calm) && (
        <button
          type="button"
          onClick={() => onPlay(clip)}
          aria-label={`Play ${clip.name}`}
          className="absolute inset-0 cursor-pointer rounded-card outline-offset-4"
        >
          <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-marker text-ink shadow-[0_6px_14px_-6px_#10182b] transition-transform group-hover:scale-110">
            <Play className="ml-0.5 size-4 fill-current" />
          </span>
        </button>
      )}
    </div>
  )
}
