import { Mail } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Jump } from '@/components/jump'
import { SplayCards, type SplayCardsItem } from '@/components/mellow/splay-cards'
import { Button } from '@/components/ui/button'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Cursor, Photo, Sel, Window } from '@/components/window'
import { proof } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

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

type Proof = (typeof proof)[number]

function ProofCard({ item, bare }: { item: Proof; bare?: boolean }) {
  return (
    <Jump
      to={item.to}
      className={cn(
        'block h-full transition-colors hover:bg-marker',
        bare ? 'size-full bg-white px-4 py-3' : 'pop rounded-card bg-white px-5 py-4 shadow-card',
      )}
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
  )
}

const proofItems: SplayCardsItem[] = proof.map((item) => ({
  title: `${item.count[1]}${item.after}`,
  description: item.text,
  content: <ProofCard item={item} bare />,
}))

export function Hero() {
  return (
    <section
      id="home"
      data-nav="home"
      tabIndex={-1}
      className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}
    >
      <div className="grid grid-cols-2 items-center gap-x-4 gap-y-3 sm:grid-cols-[1.080fr_1fr] sm:items-start sm:gap-7">
        <div className="contents sm:block sm:pt-[5vw] xl:pt-16">
          <h1
            aria-label="Denessa Sun"
            className="relative col-span-2 w-fit text-[clamp(5.200rem,28vw,9rem)] sm:col-span-1 sm:text-[clamp(5rem,14.200vw,11.900rem)]"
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
          <p className="col-span-2 mt-4 w-full min-w-0 text-[clamp(1.125rem,2.500vw,2rem)] font-medium leading-[1.35] tracking-[-.03em] sm:mt-8 sm:w-fit sm:text-[clamp(1.300rem,2.500vw,2rem)] sm:leading-[1.5] sm:pl-[8%]">
            your{' '}
            <Sel className="boot-sel" style={{ '--i': 0 } as CSSProperties}>
              social media strategist
            </Sel>
            <span className="mt-1.5 block text-left sm:text-right">
              &amp;{' '}
              <Sel className="boot-sel" style={{ '--i': 1 } as CSSProperties}>
                content creator
              </Sel>
            </span>
          </p>
          <div className="col-span-2 mt-2 flex flex-wrap gap-3 sm:col-span-1 sm:mt-9 sm:pl-[8%]">
            <Button asChild>
              <Jump to="contact">
                <Mail /> Let&apos;s make something
              </Jump>
            </Button>
            <Button asChild variant="outline">
              <Jump to="work">See the work</Jump>
            </Button>
          </div>
          <p className="col-span-2 mt-0 text-[14px] font-medium text-ink/65 sm:col-span-1 sm:mt-5 sm:text-[16px] sm:pl-[8%]">
            Kuala Lumpur · working worldwide
          </p>
        </div>
        <div className="col-span-2 col-start-1 row-start-5 mx-auto flex w-full max-w-[300px] min-w-0 sm:col-auto sm:row-auto sm:mx-0 sm:max-w-none">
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

        </div>
      </div>

      <ul
        aria-label="Results"
        className="mx-auto mt-16 hidden max-w-[940px] gap-4 sm:grid sm:grid-cols-3 lg:mt-14"
      >
        {proof.map((item, index) => (
          <li key={item.to} className="reveal" style={{ '--n': index } as CSSProperties}>
            <ProofCard item={item} />
          </li>
        ))}
      </ul>

      <div className="reveal mt-16 sm:hidden">
        <SplayCards
          items={proofItems}
          label="Results"
          width={176}
          height={184}
          spacing={32}
          splay={16}
          lean={32}
          padding={4}
        />
      </div>
    </section>
  )
}
