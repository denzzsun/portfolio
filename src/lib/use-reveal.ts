import { useEffect } from 'react'

/** Fades elements with the `reveal` class into view the first time they enter the viewport. */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal, .reveal-fade'),
    )
    if (elements.length === 0) return

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        element.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' },
    )

    for (const element of elements) {
      if (element.classList.contains('is-visible')) continue
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])
}
