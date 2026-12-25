import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 text-[17px] font-semibold transition-[background-color,transform] duration-200 active:scale-[.97] [&_svg]:size-5',
  {
    variants: {
      variant: {
        default: 'bg-ink text-white hover:bg-[#2b3550]',
        select: 'bg-[#7dbdfa] text-ink hover:bg-marker',
        outline: 'border-[1.5px] border-ink bg-white/60 text-ink hover:bg-white',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export function Button({
  className,
  variant,
  asChild,
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Component = asChild ? Slot : 'button'
  return <Component className={cn(buttonVariants({ variant }), className)} {...props} />
}
