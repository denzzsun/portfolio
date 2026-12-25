import { Mail } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Jump } from '@/components/jump'
import { Button } from '@/components/ui/button'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Cursor, Photo, Sel, Window } from '@/components/window'
import { proof } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

const files = [
  ['cafe', 'social media.jpg', 'strategy', 1909, 2576, 'object-[60%_78%]'],
  ['beauty', 'beauty.jpg', 'beauty', 1932, 2576, 'object-[50%_35%]'],
  ['travel', 'travel.jpg', 'travel', 1717, 2576, 'object-[70%_60%]'],
] as const

const letters = (word: string, from: number) =>
  [...word].map((character, index) => (
    <span
      key={index}
      className="boot-letter"
      style={{ '--i': index + from } as CSSProperties}
    >
      {character}
    </span>
  ))

export function Hero() {
  return (
    <section
      id="home"
      data-nav="home"
      data-sky
      tabIndex={-1}
      className={cn(wrap, 'pb-20 pt-24 md:pt-28')}
    >
      <div className="grid gap-10 sm:grid-cols-[1.080fr_1fr] sm:gap-7">
        <div className="sm:pt-[5vw] xl:pt-16">
          <h1
            aria-label="Denessa Sun"
            className="relative w-fit text-[clamp(5.200rem,28vw,9rem)] sm:text-[clamp(5rem,14.200vw,11.900rem)]"
          >
            <span aria-hidden className="mark boot-mark block font-serif leading-[.92]">
              {letters('denessa', 0)}
            </span>
            <span
              aria-hidden
              className="relative -mr-[.12em] -mt-[.3em] block text-right text-[.8em] leading-[.9] tracking-[-.06em] sm:-mr-[.16em]"
            >
              {letters('sun', 8)}
              <span className="boot-caret absolute -right-[.12em] top-[.12em] h-[.72em] w-[.05em] bg-bubble" />
            </span>
          </h1>
          <p className="mt-8 w-fit text-[clamp(1.300rem,2.500vw,2rem)] font-medium leading-[1.500] tracking-[-.03em] sm:pl-[8%]">
            your
            <Sel className="boot-sel" style={{ '--i': 0 } as CSSProperties}>
              social media strategist
            </Sel>
            <span className="mt-1.5 block text-right">
              &amp;
              <Sel className="boot-sel" style={{ '--i': 1 } as CSSProperties}>
                content creator
              </Sel>
            </span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3 sm:pl-[8%]">
            <Button asChild>
              <Jump to="contact">
                <Mail /> Email me about a project
              </Jump>
            </Button>
            <Button asChild variant="outline">
              <Jump to="work">See my work</Jump>
            </Button>
          </div>
        </div>
        <div className="flex items-start gap-3 lg:gap-5">
          <div className="boot-window relative min-w-0 flex-1">
            <Window title="denessa.png" dots={false} className="float">
              <Photo
                eager
                name="hero"
                alt="Denessa in a cosy rustic café, holding a burgundy woven bag"
                w={1665}
                h={2576}
                sizes="(min-width: 1240px) 460px, (min-width: 640px) 38vw, 74vw"
                className="parallax aspect-[412/480] w-full object-cover object-[50%_62%]"
              />
            </Window>
            <Cursor className="absolute -bottom-6 right-1 w-11" />
          </div>
          <ul className="w-[74px] shrink-0 space-y-5 pt-1 lg:w-[88px] lg:space-y-7">
            {files.map(([image, name, to, width, height, crop]) => (
              <li key={image}>
                <Jump to={to} className="group block text-center">
                  <span className="mx-auto block w-[60px] bg-[#dcdcde] p-1 shadow-[0_8px_16px_-8px_#1f3c7080] group-hover:bg-marker lg:w-[70px]">
                    <Photo
                      name={image}
                      alt=""
                      w={width}
                      h={height}
                      sizes="70px"
                      className={cn('aspect-[3/4] w-full object-cover', crop)}
                    />
                  </span>
                  <span className="mt-1.5 block text-[14px] font-medium leading-tight lg:text-[16px]">
                    {name}
                  </span>
                </Jump>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul
        aria-label="Results"
        className="mx-auto mt-16 grid max-w-[620px] gap-4 sm:grid-cols-2 lg:mt-14"
      >
        {proof.map((item, index) => (
          <li key={item.to} className="reveal" style={{ '--n': index } as CSSProperties}>
            <Jump
              to={item.to}
              className="pop block h-full rounded-2xl bg-white px-5 py-4 shadow-[0_14px_30px_-16px_#1f3c7099] hover:bg-marker"
            >
              <strong className="block text-[24px] font-semibold leading-tight tracking-[-.02em]">
                <NumberTicker
                  startValue={item.count[0]}
                  value={item.count[1]}
                  decimalPlaces={Number.isInteger(item.count[1]) ? 0 : 1}
                />
                {item.after}
              </strong>
              <span className="mt-1 block text-[17px] leading-snug">{item.text}</span>
            </Jump>
          </li>
        ))}
      </ul>
    </section>
  )
}
