import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

function Row({ children, reverse }: { children: ReactNode; reverse?: boolean }) {
  return (
    <div className="flex gap-(--gap) [--gap:clamp(2.500rem,5vw,4.500rem)]">
      {[0, 1].map((index) => (
        <div
          key={index}
          aria-hidden={index > 0 || undefined}
          className={cn(
            'marquee flex min-w-full shrink-0 items-center justify-around gap-(--gap)',
            reverse && '[animation-direction:reverse]',
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}

/**
 * Rows that scroll sideways under a glass lens. The lens rests on the first row and follows the pointer.
 * It shows a second, enlarged copy of the same rows, running in step with the first.
 */
export function MarqueeLens({
  rows,
  className,
  zoom = 1.6,
  radius = 'clamp(74px, 9vw, 118px)',
}: {
  rows: ReactNode[]
  className?: string
  zoom?: number
  radius?: string
}) {
  const box = useRef<HTMLDivElement>(null)

  const place = (x: string, y: string) => {
    box.current!.style.setProperty('--x', x)
    box.current!.style.setProperty('--y', y)
  }
  const rest = () => {
    box.current!.style.removeProperty('--x')
    box.current!.style.removeProperty('--y')
  }
  const move = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    const bounds = box.current!.getBoundingClientRect()
    // The page is drawn slightly smaller than its layout size.
    const scale = bounds.width / box.current!.offsetWidth
    place(
      `${(event.clientX - bounds.left) / scale}px`,
      `${(event.clientY - bounds.top) / scale}px`,
    )
  }

  const content = (
    <div className="space-y-10 py-20">
      {rows.map((row, index) => (
        <Row key={index} reverse={index % 2 === 1}>
          {row}
        </Row>
      ))}
    </div>
  )

  return (
    <div
      ref={box}
      onPointerMove={move}
      onPointerLeave={rest}
      className={cn('lens relative overflow-hidden', className)}
      style={{ '--r': radius, '--zoom': zoom } as CSSProperties}
    >
      {content}
      <div aria-hidden className="lens-view absolute inset-0 bg-white">
        <div className="lens-zoom">{content}</div>
      </div>
      <div aria-hidden className="lens-rim pointer-events-none absolute rounded-full" />
    </div>
  )
}
