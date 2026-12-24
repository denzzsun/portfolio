import { dock } from '@/lib/content'
import { media } from '@/lib/utils'

/** Mac dock on liquid glass: the edges bend whatever is behind them (Chrome); other browsers get clear frosted glass */
export function Dock() {
  return (
    <div aria-hidden className="reveal">
      <svg className="absolute size-0"><filter id="liquid" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".006 .012" numOctaves="2" seed="4" result="n" /><feGaussianBlur in="n" stdDeviation="3" result="m" /><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G" /></filter></svg>
      <div className="glass flex items-end justify-between gap-[.6%] rounded-[clamp(18px,2.600vw,38px)] px-[clamp(8px,1.700vw,26px)] py-[clamp(7px,1.100vw,17px)]">
        {dock.map((d) => <img key={d} src={media(`dock-${d}.webp`)} alt="" width={180} height={184} loading="lazy" className="dock-icon h-auto w-[7.400%]" />)}
      </div>
    </div>
  )
}
