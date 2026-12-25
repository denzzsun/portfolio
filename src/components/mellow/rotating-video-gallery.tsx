import { useEffect, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from 'motion/react'

type RotatingVideoGalleryProps = {
  items: ReactNode[]
  cardWidth?: number
  cardHeight?: number
  gap?: number
  automaticRotationDegreesPerSecond?: number
  startAngle?: number
  resetKey?: string | number
  onFrontChange?: (index: number) => void
  label?: string
}

export function RotatingVideoGallery({
  items,
  cardWidth = 210,
  cardHeight = 270,
  gap = 48,
  automaticRotationDegreesPerSecond = 7.2,
  startAngle = 0,
  resetKey,
  onFrontChange,
  label,
}: RotatingVideoGalleryProps) {
  const galleryRotation = useMotionValue(startAngle)
  const [reduced, setReduced] = useState(false)
  const [mounted, setMounted] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef(false)
  const hoverRef = useRef(false)
  const inViewRef = useRef(true)
  const velocityRef = useRef(0)
  const lastXRef = useRef(0)
  const lastTRef = useRef(0)
  const movedRef = useRef(0)
  const capturedRef = useRef(false)
  const frontRef = useRef(0)
  const callbackRef = useRef(onFrontChange)

  const count = items.length
  const safeCount = Math.max(3, count)
  const radius = cardWidth / 2 / Math.tan(Math.PI / safeCount) + gap
  const perspective = 1100
  const frontScale = radius < perspective ? perspective / (perspective - radius) : 1
  const frameHeight = Math.round(cardHeight * frontScale) + 48

  useEffect(() => {
    callbackRef.current = onFrontChange
  }, [onFrontChange])

  useEffect(() => {
    setMounted(true)
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setReduced(query.matches)
      if (query.matches) {
        galleryRotation.set(startAngle)
        velocityRef.current = 0
        frontRef.current = 0
        callbackRef.current?.(0)
      }
    }
    sync()
    query.addEventListener('change', sync)
    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting
    })
    if (rootRef.current) observer.observe(rootRef.current)
    return () => {
      query.removeEventListener('change', sync)
      observer.disconnect()
    }
  }, [galleryRotation, startAngle])

  useEffect(() => {
    if (!mounted) return
    galleryRotation.set(startAngle)
    velocityRef.current = 0
    frontRef.current = 0
    callbackRef.current?.(0)
  }, [mounted, resetKey, galleryRotation, startAngle])

  useMotionValueEvent(galleryRotation, 'change', (value) => {
    if (count < 1) return
    const step = 360 / count
    const index = ((Math.round(-value / step) % count) + count) % count
    if (index !== frontRef.current) {
      frontRef.current = index
      callbackRef.current?.(index)
    }
  })

  useAnimationFrame((_, delta) => {
    if (!mounted || reduced || draggingRef.current || !inViewRef.current) return
    const dt = Math.min(delta, 50) / 1000
    const velocity = velocityRef.current
    if (Math.abs(velocity) > 2) {
      galleryRotation.set(galleryRotation.get() + velocity * dt)
      velocityRef.current = velocity * Math.exp(-dt * 2.4)
    } else if (!hoverRef.current && automaticRotationDegreesPerSecond) {
      galleryRotation.set(galleryRotation.get() - automaticRotationDegreesPerSecond * dt)
    }
  })

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return
    draggingRef.current = true
    capturedRef.current = false
    velocityRef.current = 0
    movedRef.current = 0
    lastXRef.current = event.clientX
    lastTRef.current = performance.now()
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return
    const now = performance.now()
    const dx = event.clientX - lastXRef.current
    const dt = Math.max(1, now - lastTRef.current) / 1000
    const degrees = dx * 0.3
    movedRef.current += Math.abs(dx)
    if (!capturedRef.current && movedRef.current > 6) {
      capturedRef.current = true
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture can be unavailable for synthetic events.
      }
    }
    galleryRotation.set(galleryRotation.get() + degrees)
    velocityRef.current = degrees / dt
    lastXRef.current = event.clientX
    lastTRef.current = now
  }

  const endDrag = () => {
    draggingRef.current = false
    capturedRef.current = false
    velocityRef.current = Math.max(-480, Math.min(480, velocityRef.current))
  }

  if (reduced || !mounted) {
    return (
      <div ref={rootRef} className="flex flex-wrap items-center justify-center gap-4 p-4">
        {items.map((item, index) => (
          <div key={index} className="shrink-0" style={{ width: cardWidth, maxWidth: '100%', height: cardHeight }}>
            {item}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-label={label ?? `Rotating video gallery with ${count} cards — drag to spin`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={() => {
        hoverRef.current = true
      }}
      onPointerLeave={() => {
        hoverRef.current = false
      }}
      onClickCapture={(event) => {
        if (movedRef.current > 6) {
          event.preventDefault()
          event.stopPropagation()
          movedRef.current = 0
        }
      }}
      className="relative flex cursor-grab touch-pan-y items-center justify-center overflow-hidden select-none active:cursor-grabbing"
      style={{ height: frameHeight, perspective }}
    >
      <div
        className="relative"
        style={{ width: cardWidth, height: cardHeight, transformStyle: 'preserve-3d' }}
      >
        {items.map((item, index) => (
          <RotatingVideoCard
            key={index}
            index={index}
            total={count}
            radius={radius}
            galleryRotation={galleryRotation}
            width={cardWidth}
            height={cardHeight}
          >
            {item}
          </RotatingVideoCard>
        ))}
      </div>
    </div>
  )
}

function RotatingVideoCard({
  index,
  total,
  radius,
  galleryRotation,
  width,
  height,
  children,
}: {
  index: number
  total: number
  radius: number
  galleryRotation: MotionValue<number>
  width: number
  height: number
  children: ReactNode
}) {
  const step = 360 / Math.max(3, total)
  const transform = useTransform(
    galleryRotation,
    (value) => `rotateY(${index * step + value}deg) translateZ(${radius}px)`,
  )
  const opacity = useTransform(galleryRotation, (value) => {
    const angle = ((index * step + value) * Math.PI) / 180
    return 0.18 + 0.82 * (0.5 + 0.5 * Math.cos(angle))
  })
  return (
    <motion.div className="absolute inset-0" style={{ width, height, transform, opacity }}>
      {children}
    </motion.div>
  )
}
