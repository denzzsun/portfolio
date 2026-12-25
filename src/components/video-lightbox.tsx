import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Dots } from '@/components/window'
import type { Clip } from '@/lib/content'
import { media } from '@/lib/utils'

export function VideoLightbox({ clip, onClose }: { clip: Clip | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!clip) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [clip, onClose])

  if (!clip) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${clip.name} video`}
      className="fixed inset-0 z-[80] grid place-items-center bg-ink/85 p-4 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex max-h-[94svh] w-full max-w-[430px] flex-col overflow-hidden rounded-card border border-white/20 bg-[#0c1424] shadow-[0_40px_90px_-30px_#000]">
        <div className="flex items-center gap-3 px-4 py-3 text-white">
          <Dots />
          <div className="min-w-0 flex-1">
            <p className="pixel text-[16px] uppercase leading-none tracking-[.07em] text-white/55">
              now playing
            </p>
            <p className="mt-1 truncate text-[16px] font-semibold leading-tight">{clip.name}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-marker hover:text-ink"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="min-h-0 flex-1 bg-black">
          <video
            key={clip.id}
            src={media(`${clip.id}.mp4`)}
            poster={media(`v-${clip.id}.webp`)}
            className="mx-auto max-h-[78svh] w-full object-contain"
            autoPlay
            controls
            playsInline
          />
        </div>
      </div>
    </div>
  )
}
