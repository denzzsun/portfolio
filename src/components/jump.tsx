import type { CSSProperties, MouseEvent, ReactNode } from 'react'

function goTo(id: string) {
  const element = document.getElementById(id)
  if (!element) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
  element.focus({ preventScroll: true })
  try {
    history.replaceState(null, '', `#${id}`)
  } catch {
    // Not allowed inside some previews.
  }
}

type JumpProps = {
  to: string
  children: ReactNode
  onGo?: () => void
  className?: string
  style?: CSSProperties
  'aria-current'?: 'true'
}

export function Jump({ to, children, onGo, ...props }: JumpProps) {
  return (
    <a
      href={`#${to}`}
      {...props}
      onClick={(event: MouseEvent) => {
        event.preventDefault()
        onGo?.()
        goTo(to)
      }}
    >
      {children}
    </a>
  )
}
