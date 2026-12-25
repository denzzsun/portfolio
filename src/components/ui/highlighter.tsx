import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { useInView } from 'motion/react'
import { annotate } from 'rough-notation'

type HighlighterProps = {
  children: ReactNode
  action?: 'highlight' | 'underline'
  color?: string
  strokeWidth?: number
  iterations?: number
}

export function Highlighter({
  children,
  action = 'highlight',
  color = '#d9bd63',
  strokeWidth = 1.5,
  iterations = 2,
}: HighlighterProps) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(elementRef, { once: true, margin: '-10%' })

  useEffect(() => {
    const element = elementRef.current
    if (!inView || !element) return

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const annotation = annotate(element, {
      type: action,
      color,
      strokeWidth,
      animationDuration: calm ? 0 : 600,
      iterations,
    })
    annotation.show()

    const observer = new ResizeObserver(() => {
      annotation.hide()
      annotation.show()
    })
    observer.observe(element)
    observer.observe(document.body)

    return () => {
      annotation.remove()
      observer.disconnect()
    }
  }, [inView, action, color, strokeWidth, iterations])

  return (
    <span ref={elementRef} className="relative inline-block bg-transparent">
      {children}
    </span>
  )
}
