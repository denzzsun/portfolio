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
      className="overflow-x-clip bg-white pb-20 pt-24 md:pb-24 md:pt-32"
    >
      <h2 className={cn(wrap, 'h2 text-center')}>
        brands I've <Mark className="wipe">worked</Mark> with
      </h2>
      <MarqueeLens rows={[renderRow(logos.slice(0, 11)), renderRow(logos.slice(11))]} />
    </section>
  )
}
