import { ArrowLeft, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { folders, type Clip } from '@/lib/content'
import { cn, media } from '@/lib/utils'
import { FolderIcon } from './folder-icon'

const previewOnly = import.meta.env.VITE_PREVIEW === '1'

function Viewer({ clip }: { clip: Clip }) {
  const [failed, setFailed] = useState(previewOnly)
  const turn = clip.sideways ? 'absolute left-1/2 top-1/2 h-[177.78%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90' : 'size-full object-contain'
  return (
    <div className={cn('relative mx-auto overflow-hidden rounded-xl bg-ink', clip.sideways ? 'aspect-video w-full max-w-[760px]' : 'aspect-[9/16] h-[min(62dvh,680px)] max-w-full')}>
      {failed ? (
        <>
          <img src={media(`v-${clip.id}.webp`)} alt="" className={turn} />
          <p className="absolute inset-x-3 bottom-3 rounded-lg bg-white p-3 text-center text-[15px]">{previewOnly ? 'Still image. Videos play in the full site.' : "This video couldn't load. You can watch more on my Instagram, @denzzsun."}</p>
        </>
      ) : clip.sideways ? <Sideways clip={clip} turn={turn} onError={() => setFailed(true)} /> : (
        <video className={turn} src={media(`${clip.id}.mp4`)} poster={media(`v-${clip.id}.webp`)} controls autoPlay playsInline onError={() => setFailed(true)} />
      )}
    </div>
  )
}
// Filmed sideways, so it is turned upright here. The built-in controls would turn with it; tapping plays and pauses instead.
function Sideways({ clip, turn, onError }: { clip: Clip; turn: string; onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  return (
    <button type="button" className="absolute inset-0 cursor-pointer" aria-label={playing ? 'Pause video' : 'Play video'} onClick={() => (ref.current!.paused ? void ref.current!.play() : ref.current!.pause())}>
      <video ref={ref} className={turn} src={media(`${clip.id}.mp4`)} poster={media(`v-${clip.id}.webp`)} autoPlay playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={onError} />
      {!playing && <span className="absolute left-1/2 top-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-white"><Play className="ml-1 fill-ink" /></span>}
    </button>
  )
}

export type Open = { folder: string; clip?: string }
export default function Finder({ open, onChange }: { open: Open | null; onChange: (o: Open | null) => void }) {
  const [shown, setShown] = useState(open)
  if (open && open !== shown) setShown(open) // keep contents while the window closes
  const folder = folders.find((f) => f.id === shown?.folder) ?? folders[0]
  const at = folder.clips.findIndex((c) => c.id === shown?.clip)
  const clip = folder.clips[at]
  const body = useRef<HTMLDivElement>(null)
  useEffect(() => { body.current?.scrollTo(0, 0) }, [shown])
  const step = (d: number) => onChange({ folder: folder.id, clip: folder.clips[(at + d + folder.clips.length) % folder.clips.length].id })
  return (
    <Dialog open={!!open} onOpenChange={(o) => !o && onChange(null)}>
      <DialogContent
        className="inset-x-0 bottom-0 top-6 rounded-t-2xl md:inset-auto md:left-1/2 md:top-1/2 md:h-[min(86dvh,860px)] md:w-[min(94vw,1120px)] md:-translate-1/2 md:rounded-2xl"
        onKeyDown={(e) => { if (clip && !(e.target instanceof HTMLVideoElement)) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) } }}>
        <div className="flex h-14 shrink-0 items-center gap-2 bg-[#e3e2e6] pl-4 pr-2">
          {clip && <button type="button" onClick={() => onChange({ folder: folder.id })} className="-ml-2 flex h-11 cursor-pointer items-center gap-1.5 rounded-lg px-2 font-semibold hover:bg-white/70"><ArrowLeft className="size-5" /> Back</button>}
          <DialogTitle className="min-w-0 flex-1 truncate text-[17px] font-semibold">{folder.label}</DialogTitle>
          <DialogClose aria-label="Close window" className="grid size-11 cursor-pointer place-items-center rounded-lg hover:bg-white/70"><X className="size-5" /></DialogClose>
        </div>
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <nav aria-label="Folders" className="flex shrink-0 gap-1 overflow-x-auto border-b border-[#d8dce6] bg-[#f3f5fa] p-2 md:w-56 md:flex-col md:border-b-0 md:border-r md:p-3">
            {folders.map((f) => (
              <button key={f.id} type="button" aria-current={f === folder || undefined} onClick={() => onChange({ folder: f.id })}
                className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-left text-[16px] hover:bg-white aria-[current]:bg-select aria-[current]:font-semibold">
                <FolderIcon className="w-6 shrink-0" /> {f.label}
              </button>
            ))}
          </nav>
          <div ref={body} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:p-7">
            {clip ? (
              <>
                <Viewer key={clip.id} clip={clip} />
                <div className="mx-auto mt-4 flex max-w-md items-center justify-between gap-3">
                  <button type="button" aria-label="Previous video" onClick={() => step(-1)} className="grid size-12 cursor-pointer place-items-center rounded-full bg-select hover:bg-marker"><ChevronLeft /></button>
                  <p className="text-center leading-snug"><strong className="block text-[19px]">{clip.name}</strong>{clip.place}</p>
                  <button type="button" aria-label="Next video" onClick={() => step(1)} className="grid size-12 cursor-pointer place-items-center rounded-full bg-select hover:bg-marker"><ChevronRight /></button>
                </div>
              </>
            ) : (
              <>
                {folder.quote && <p className="mb-7 max-w-[62ch] rounded-[22px] rounded-bl-md bg-bubble px-5 py-3.5 text-[17px] leading-relaxed text-white">{folder.quote}</p>}
                <ul className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-3">{folder.clips.map((c) => <li key={c.id}><Thumb clip={c} onClick={() => onChange({ folder: folder.id, clip: c.id })} /></li>)}</ul>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
export function Thumb({ clip, onClick }: { clip: Clip; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group block w-full cursor-pointer text-left">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-xl bg-[#d5deec]">
        <img src={media(`v-${clip.id}.webp`)} alt="" width={540} height={960} loading="lazy" decoding="async"
          className={cn('size-full object-cover object-[50%_35%] transition-transform duration-500 group-hover:scale-[1.04]', clip.sideways && 'scale-[1.3] -rotate-90 group-hover:scale-[1.36]')} />
        <span className="absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-white transition-colors group-hover:bg-marker"><Play className="ml-0.5 size-5 fill-ink" /></span>
      </span>
      <span className="mt-2.5 block text-[17px] font-semibold leading-snug">{clip.name}</span>
      {clip.place && <span className="block text-[16px] text-soft">{clip.place}</span>}
    </button>
  )
}
