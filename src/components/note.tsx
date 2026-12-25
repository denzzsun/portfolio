import { ChevronLeft, CircleEllipsis, Plus, Share } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Row({
  title,
  children,
  open,
}: {
  title: string
  children: ReactNode
  open?: boolean
}) {
  return (
    <details className="row border-b border-[#d9d2ba] last:border-b-0" open={open}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-2 text-[17px] font-semibold hover:text-bubble">
        {title}
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white">
          <Plus className="plus size-4.5" />
        </span>
      </summary>
      <div className="max-w-[62ch] pb-4 text-[16px] leading-relaxed md:text-[17px]">{children}</div>
    </details>
  )
}

export function Note({
  title,
  children,
  className,
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn('window reveal rounded-2xl bg-note', className)}>
      <div
        aria-hidden
        className="flex items-center gap-1 px-4 pt-4 text-[#b98516] md:px-5"
      >
        <ChevronLeft className="size-5" />
        <span className="text-[15px] font-semibold">Notes</span>
        <Share className="ml-auto size-5" />
        <CircleEllipsis className="ml-3 size-5.5" />
      </div>
      <div className="px-5 pb-6 pt-3 md:px-6">
        <h3 className="w-fit border-r-[3px] border-[#d59d1c] bg-[#efd9a0] px-2 py-0.5 text-[20px] font-semibold tracking-[-.02em]">
          {title}
        </h3>
        <div className="mt-3 text-[16px] leading-relaxed md:text-[17px]">{children}</div>
      </div>
    </div>
  )
}
