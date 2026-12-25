import type { CSSProperties } from 'react'
import { MarqueeLens } from '@/components/ui/marquee-lens'
import { Mark } from '@/components/window'
import { logos } from '@/lib/content'
import { cn, media, wrap } from '@/lib/utils'

function renderRow(list: typeof logos) {
  return list.map(([name, file, height, imageWidth, imageHeight]) => {
    const width = Math.round((height * imageWidth) / imageHeight)
    return (
      <img
        key={file}
        src={media(`l-${file}.webp`)}
        alt={name}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="shrink-0"
        style={{ height, width }}
      />
    )
  })
}

export function Brands() {
  return (
    <section
      id="work"
      data-nav="work"
      tabIndex={-1}
      className="overflow-x-clip pb-14 pt-14 md:pb-20 md:pt-20"
    >
      <h2 className={cn(wrap, 'h2 reveal text-center')}>
        brands I&apos;ve made <Mark className="wipe">noise</Mark> for
      </h2>
      <p
        className="reveal mx-auto mt-4 max-w-[30em] px-4 text-center text-[17px] font-medium leading-snug text-soft"
        style={{ '--n': 1 } as CSSProperties}
      >
        30+ global brands. A few you&apos;ve definitely got on your shelf.
      </p>
      <div className="reveal" style={{ '--n': 2 } as CSSProperties}>
        <MarqueeLens rows={[renderRow(logos.slice(0, 11)), renderRow(logos.slice(11))]} />
      </div>
    </section>
  )
}
