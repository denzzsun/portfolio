import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
export function Dots() {
  return <span aria-hidden className="flex gap-1.5">{['#f0524f', '#fce76a', '#8dc63f'].map((c) => <i key={c} className="size-3 rounded-full" style={{ background: c }} />)}</span>
}
export function Window({ title, className, bar, children }: { title: string; className?: string; bar?: string; children: ReactNode }) {
  return (
    <div className={cn('window overflow-hidden rounded-xl bg-white', className)}>
      <div className={cn('flex h-11 items-center gap-3 bg-[#e3e2e6] px-4', bar)}><Dots /><span className="truncate text-[15px] font-semibold">{title}</span></div>
      {children}
    </div>
  )
}
export function Mark({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn('mark font-serif', className)}>{children}</em>
}
