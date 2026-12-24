import * as D from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export const Dialog = D.Root
export const DialogTitle = D.Title
export const DialogClose = D.Close
export function DialogContent({ className, children, ...p }: ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="dialog-overlay fixed inset-0 z-50 bg-[#1b2a4a]/45" />
      <D.Content aria-describedby={undefined} className={cn('dialog-window fixed z-50 flex flex-col overflow-hidden bg-white', className)} {...p}>{children}</D.Content>
    </D.Portal>
  )
}
