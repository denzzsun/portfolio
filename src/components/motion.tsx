import { Plus } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Words brighten one after another as the text scrolls up the page */
export function Words({ children, className }: { children: string; className?: string }) {
  const words = children.split(' ')
  return <p className={cn('words', className)}>{words.map((w, k) => <span key={k} style={{ '--k': k / words.length } as CSSProperties}>{w} </span>)}</p>
}

/** Counts up once, when it comes into view. The finished number is in the page from the start. */
export function CountUp({ from, to }: { from: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const show = (n: number) => (Number.isInteger(to) ? `${Math.round(n)}` : n.toFixed(1))
  const [text, setText] = useState(show(to))
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1500)
        setText(show(from + (to - from) * (1 - (1 - t) ** 3)))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(ref.current!)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to])
  return <span ref={ref} className="tabular-nums">{text}</span>
}

/** One row that opens to show more */
export function Row({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="row border-b border-[#d9d2ba] last:border-b-0" open={open}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 text-[17px] font-semibold hover:text-bubble">
        {title}<span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white"><Plus className="plus size-4.5" /></span>
      </summary>
      <div className="max-w-[62ch] pb-4 text-[16px] leading-relaxed md:text-[17px]">{children}</div>
    </details>
  )
}
