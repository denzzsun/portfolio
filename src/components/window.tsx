import type { CSSProperties, ReactNode } from 'react'
import { cn, media } from '@/lib/utils'

function Dots() {
  return (
    <span aria-hidden className="flex gap-1.5">
      {['#f0524f', '#fce76a', '#8dc63f'].map((color) => (
        <i key={color} className="size-3 rounded-full" style={{ background: color }} />
      ))}
    </span>
  )
}

export function Window({
  title,
  className,
  dots = true,
  children,
}: {
  title?: string
  className?: string
  dots?: boolean
  children: ReactNode
}) {
  return (
    <div className={cn('window overflow-hidden rounded-xl bg-white', className)}>
      <div className="flex h-11 items-center gap-3 bg-[#dcdade] px-4">
        {dots && <Dots />}
        {title && <span className="truncate text-[15px] font-bold">{title}</span>}
      </div>
      {children}
    </div>
  )
}

/** Yellow highlighter behind italic lettering. */
export function Mark({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn('mark font-serif', className)}>{children}</em>
}

/** Blue text selection with drag handles, as if just selected on a phone. */
export function Sel({
  children,
  className,
  style,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
}) {
  return (
    <span className={cn('sel', className)} style={style}>
      {children}
    </span>
  )
}

export function Cursor({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 34"
      className={cn('cursor pointer-events-none w-9 drop-shadow-md', className)}
    >
      <path
        d="M2 2v25l6-5.500 4.300 10 4.700-2-4.300-9.800H21z"
        fill="#fff"
        stroke="#10182b"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Bubble({
  children,
  side,
  className,
}: {
  children: ReactNode
  side: 'left' | 'right'
  className?: string
}) {
  return (
    <p
      className={cn(
        'bubble reveal relative w-fit max-w-[846px] rounded-[22px] bg-bubble px-5 py-3.5 text-[16px] leading-[1.450] text-white md:text-[17px]',
        side === 'left' ? 'bubble-l' : 'bubble-r',
        className,
      )}
    >
      {children}
    </p>
  )
}

/** A photo in several sizes; the browser picks the right one for the screen. */
const photoWidths = [160, 400, 600, 800, 1200, 1600] as const

export function Photo({
  name,
  alt,
  w,
  h,
  sizes,
  className,
  eager,
}: {
  name: string
  alt: string
  w: number
  h: number
  sizes: string
  className?: string
  eager?: boolean
}) {
  const srcSet = photoWidths.map((width) => `${media(`${name}-${width}.webp`)} ${width}w`).join(', ')
  const img = (
    <img
      src={media(`${name}-800.webp`)}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={w}
      height={h}
      className={className}
      {...(eager
        ? { fetchPriority: 'high' as const }
        : { loading: 'lazy' as const, decoding: 'async' as const })}
    />
  )

  return eager ? <picture>{img}</picture> : img
}
