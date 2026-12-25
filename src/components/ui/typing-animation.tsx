import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type TypingAnimationProps = {
  children: string
  className?: string
  as?: 'span' | 'p' | 'div'
  typeSpeed?: number
  delay?: number
  startOnView?: boolean
  showCursor?: boolean
}

export function TypingAnimation({
  children,
  className,
  as: Component = 'span',
  typeSpeed = 100,
  delay = 0,
  startOnView = true,
  showCursor = true,
}: TypingAnimationProps) {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [visibleCount, setVisibleCount] = useState(0)
  const [started, setStarted] = useState(!startOnView)
  const characters = Array.from(children)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStarted(true)
      setVisibleCount(characters.length)
      return
    }
    if (!startOnView || !element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [startOnView, element, characters.length])

  useEffect(() => {
    if (!started || visibleCount >= characters.length) return
    const wait = visibleCount === 0 && delay > 0 ? delay : typeSpeed
    const timer = setTimeout(() => setVisibleCount((count) => count + 1), wait)
    return () => clearTimeout(timer)
  }, [started, visibleCount, characters.length, typeSpeed, delay])

  const typing = visibleCount < characters.length
  const text = characters.slice(0, visibleCount).join('')

  return (
    <Component ref={setElement} className={cn('relative', className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden className="invisible">
        {children}
      </span>
      <span aria-hidden className="absolute inset-0">
        {text}
        {showCursor && typing && (
          <span className="animate-blink-cursor inline-block">|</span>
        )}
      </span>
    </Component>
  )
}
