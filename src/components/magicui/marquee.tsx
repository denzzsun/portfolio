// Marquee, after magicui.design (MIT)
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
export function Marquee({ children, reverse, className }: { children: ReactNode; reverse?: boolean; className?: string }) {
  return (
    <div className={cn('group flex gap-(--gap) overflow-hidden [--gap:4.5rem]', className)}>
      {[0, 1].map((i) => (
        <div key={i} aria-hidden={i > 0} className={cn('marquee flex min-w-full shrink-0 items-center justify-around gap-(--gap)', reverse && '[animation-direction:reverse]')}>{children}</div>
      ))}
    </div>
  )
}
