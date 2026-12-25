import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export interface GravityTagsProps {
  tags: string[]
  /** Tags rendered in the accent color. */
  accentTags?: string[]
  /** Playground height in px. */
  height?: number
  /** Gravity in px/s². */
  gravity?: number
  className?: string
  style?: CSSProperties
}

interface Body {
  x: number
  y: number
  vx: number
  vy: number
  /** Capsule half-length (pill body minus the round caps). */
  hl: number
  /** Capsule radius — half the chip height. */
  r: number
  el: HTMLDivElement
  dragged: boolean
}

/**
 * A physics playground for tags — chips rain in from above, land as capsule
 * bodies, pile up, and can be grabbed and thrown with real inertia.
 * Source: Mellow UI Gravity Tags (https://www.mellowui.com/components/gravity-tags).
 */
export function GravityTags({
  tags,
  accentTags = [],
  height = 360,
  gravity = 1800,
  className,
  style,
}: GravityTagsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chipRefs = useRef<(HTMLDivElement | null)[]>([])
  const [reduced, setReduced] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const onChange = () => setReduced(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduced || !visible) return
    const container = containerRef.current
    if (!container) return

    let W = container.clientWidth || container.getBoundingClientRect().width || 320
    const H = height

    const bodies: Body[] = []
    chipRefs.current.slice(0, tags.length).forEach((el, i) => {
      if (!el) return
      const w = el.offsetWidth
      const h = el.offsetHeight
      bodies.push({
        x: 40 + ((i * 97) % Math.max(1, W - 80)),
        y: -h - i * 90,
        vx: (((i * 37) % 100) / 100 - 0.5) * 120,
        vy: 0,
        hl: Math.max(0, (w - h) / 2),
        r: h / 2,
        el,
        dragged: false,
      })
    })

    let raf = 0
    let last = performance.now()
    let idleFrames = 0
    let asleep = false
    const wake = () => {
      asleep = false
      idleFrames = 0
    }

    const ro = new ResizeObserver(() => {
      const nextW = container.clientWidth
      if (nextW > 0 && nextW !== W) {
        const ratio = nextW / W
        W = nextW
        for (const b of bodies) {
          b.x = Math.min(W - b.hl - b.r, Math.max(b.hl + b.r, b.x * ratio))
        }
      }
      wake()
    })
    ro.observe(container)

    let dragBody: Body | null = null
    const pointer = { x: 0, y: 0 }
    const toLocal = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onDown = (e: PointerEvent) => {
      const body = bodies.find(
        (b) => b.el === e.target || b.el.contains(e.target as Node),
      )
      if (!body) return
      dragBody = body
      body.dragged = true
      toLocal(e)
      try {
        container.setPointerCapture(e.pointerId)
      } catch {
        // pointer may already be gone (pen lift, synthetic events)
      }
      wake()
    }
    const onMove = (e: PointerEvent) => {
      if (!dragBody) return
      toLocal(e)
      wake()
    }
    const onUp = () => {
      if (dragBody) {
        dragBody.dragged = false
        dragBody = null
      }
    }
    container.addEventListener('pointerdown', onDown)
    container.addEventListener('pointermove', onMove)
    container.addEventListener('pointerup', onUp)
    container.addEventListener('pointercancel', onUp)

    const closestOnSeg = (cx: number, half: number, px: number) =>
      cx + Math.max(-half, Math.min(half, px - cx))

    const step = (dt: number) => {
      for (const b of bodies) {
        if (b.dragged) {
          b.vx = (pointer.x - b.x) * 16
          b.vy = (pointer.y - b.y) * 16
        } else {
          b.vy += gravity * dt
        }
        b.x += b.vx * dt
        b.y += b.vy * dt

        if (b.x - b.hl - b.r < 0) {
          b.x = b.hl + b.r
          b.vx *= -0.4
        }
        if (b.x + b.hl + b.r > W) {
          b.x = W - b.hl - b.r
          b.vx *= -0.4
        }
        if (b.y + b.r > H) {
          b.y = H - b.r
          b.vy *= -0.35
          b.vx *= 0.96
        }
      }
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i]
          const c = bodies[j]
          let p1 = closestOnSeg(a.x, a.hl, c.x)
          const p2 = closestOnSeg(c.x, c.hl, p1)
          p1 = closestOnSeg(a.x, a.hl, p2)
          let dx = p2 - p1
          let dy = c.y - a.y
          let d = Math.hypot(dx, dy)
          const minD = a.r + c.r
          if (d >= minD) continue
          if (d < 0.0001) {
            dx = 0
            dy = 1
            d = 1
          }
          const nx = dx / d
          const ny = dy / d
          const pen = (minD - d) / 2
          if (!a.dragged) {
            a.x -= nx * pen
            a.y -= ny * pen
          }
          if (!c.dragged) {
            c.x += nx * pen
            c.y += ny * pen
          }
          const rel = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny
          if (rel < 0) {
            const imp = (-(1 + 0.2) * rel) / 2
            if (!a.dragged) {
              a.vx -= imp * nx
              a.vy -= imp * ny
            }
            if (!c.dragged) {
              c.vx += imp * nx
              c.vy += imp * ny
            }
          }
        }
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - last) / 1000, 0.033)
      last = now
      if (asleep) return

      const SUB = 3
      for (let s = 0; s < SUB; s++) step(dt / SUB)

      let maxV = 0
      for (const b of bodies) {
        maxV = Math.max(maxV, Math.abs(b.vx), Math.abs(b.vy))
        const tilt = Math.max(-8, Math.min(8, b.vx * 0.03))
        b.el.style.transform = `translate(${b.x - b.hl - b.r}px, ${
          b.y - b.r
        }px) rotate(${tilt}deg)`
      }
      if (maxV < 3) idleFrames++
      else idleFrames = 0
      if (idleFrames > 60) asleep = true
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      container.removeEventListener('pointerdown', onDown)
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerup', onUp)
      container.removeEventListener('pointercancel', onUp)
    }
  }, [reduced, height, gravity, tags, visible])

  const chipClass = (tag: string) =>
    cn(
      'whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium select-none',
            accentTags.includes(tag)
        ? 'border-transparent bg-bubble text-white shadow-[inset_0_1px_0_#ffffff33]'
        : 'border-ink/15 bg-white/70 text-ink',
    )

  if (reduced) {
    return (
      <div
        className={cn(
          'flex flex-wrap content-center items-center justify-center gap-2 rounded-lg border border-[var(--rule)] p-6',
          className,
        )}
        style={{ minHeight: height, ...style }}
      >
        {tags.map((tag, i) => (
          <div key={tag + i} className={chipClass(tag)}>
            {tag}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full touch-none overflow-hidden rounded-card border border-[var(--rule)] select-none',
        className,
      )}
      style={{ height, ...style }}
    >
      {tags.map((tag, i) => (
        <div
          key={tag + i}
          ref={(el) => {
            chipRefs.current[i] = el
          }}
          className={
            'absolute top-0 left-0 cursor-grab will-change-transform active:cursor-grabbing ' +
            chipClass(tag)
          }
          style={{ transform: 'translate(-200%, -200%)' }}
        >
          {tag}
        </div>
      ))}
    </div>
  )
}
