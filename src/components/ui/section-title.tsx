import { cn } from '@/lib/utils'
import { Cursor, Mark } from '@/components/window'

type SectionTitleProps = {
  children: string
  sub: string
  before?: string
  className?: string
}

export function SectionTitle({ children, sub, before, className }: SectionTitleProps) {
  return (
    <div className={cn('relative mx-auto w-fit text-center', className)}>
      <h2 className="text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none">
        {before && (
          <span aria-hidden className="mr-2 text-[.7em]">
            {before}
          </span>
        )}
        <Mark className="wipe">{children}</Mark>
      </h2>
      <p className="relative mt-1 text-[clamp(1.500rem,2.900vw,2.200rem)] font-medium leading-tight tracking-[-.03em]">
        {sub}
      </p>
      <Cursor className="absolute -bottom-1 -right-7 max-sm:-bottom-4 max-sm:w-8" />
    </div>
  )
}
