import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Jump } from '@/components/jump'
import { SplayCards, type SplayCardsItem } from '@/components/mellow/splay-cards'
import { Highlighter } from '@/components/ui/highlighter'
import { Separator } from '@/components/ui/separator'
import { Mark } from '@/components/window'
import { services } from '@/lib/content'
import { useMediaQuery } from '@/lib/use-media-query'
import { cn, wrap } from '@/lib/utils'

type Service = (typeof services)[number]

const tones: Record<string, string> = {
  strategy: 'bg-marker',
  'video-world': 'bg-[#b9d9fb]',
  contact: 'bg-[#f2d5e5]',
}

const ctas: Record<string, string> = {
  strategy: 'See the strategy',
  'video-world': 'See the content',
  contact: 'Start a collab',
}

function ServiceCard({
  service,
  compact,
  onTopic,
}: {
  service: Service
  compact: boolean
  onTopic: (topic: string) => void
}) {
  const tone = tones[service.to] ?? tones.contact
  const cta = ctas[service.to] ?? ctas.contact

  return (
    <div className={cn('flex h-full flex-col bg-white/90 text-ink', compact ? 'p-3' : 'p-4')}>
      <div className="flex items-center justify-between">
        <span
          className="pixel text-[12px] uppercase tracking-[.08em] text-ink/60"
        >
          {service.kicker}
        </span>
        <span
          aria-hidden
          className={cn(
            'grid place-items-center rounded-full ring-1 ring-ink/10',
            tone,
            compact ? 'size-8 text-[20px]' : 'size-10 text-[26px]',
          )}
        >
          {service.icon}
        </span>
      </div>
      <h3
        className={cn(
          'mt-2.5 font-serif italic leading-[.95] tracking-[-.02em]',
          compact ? 'text-[1.45rem]' : 'text-[1.9rem]',
        )}
      >
        {service.title}
      </h3>
      <p
        className={cn(
          'mt-2 font-medium leading-[1.2] tracking-[-.015em]',
          compact ? 'text-[11.5px]' : 'text-[13.5px]',
        )}
      >
        {service.blurb}
      </p>
      <ul
        className={cn(
          'mt-auto space-y-1 border-t border-ink/20 pt-2.5',
          compact ? 'text-[10.5px] leading-[1.28]' : 'text-[12.5px] leading-[1.3]',
        )}
      >
        {service.items.map((item) => (
          <li key={item} className="flex gap-1.5">
            <span aria-hidden className="mt-[.4em] size-1.5 shrink-0 rounded-full bg-ink" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <Jump
        to={service.to}
        onGo={() => onTopic(service.title)}
        className={cn(
          'mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-ink px-3 font-semibold text-white transition-colors hover:bg-bubble',
          compact ? 'min-h-8 text-[11px]' : 'min-h-9 text-[12.5px]',
        )}
      >
        {cta}
        <ArrowUpRight className="size-3.5" />
      </Jump>
    </div>
  )
}

function ServicesSplay({ onTopic }: { onTopic: (topic: string) => void }) {
  const compact = useMediaQuery('(max-width: 639px)')
  const items: SplayCardsItem[] = services.map((service) => ({
    title: service.title,
    meta: service.kicker,
    description: service.blurb,
    content: <ServiceCard service={service} compact={compact} onTopic={onTopic} />,
  }))

  return (
    <SplayCards
      items={items}
      label="Services I provide"
      width={compact ? 184 : 230}
      height={compact ? 306 : 350}
      spacing={compact ? 32 : 52}
      splay={compact ? 16 : 80}
      lean={compact ? 34 : 40}
      padding={compact ? 8 : 24}
    />
  )
}

export function About({ onTopic }: { onTopic: (topic: string) => void }) {
  return (
    <section id="about" data-nav="about" tabIndex={-1} className="relative overflow-x-clip">
      <div className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}>
        <div className="grid items-start xl:grid-cols-[1fr_auto_1.05fr] xl:gap-x-[4.5%]">
          <div className="reveal flex items-end border-b border-ink/15 pb-4 xl:col-start-1 xl:row-start-1">
            <div className="relative w-fit">
              <h2 className="h2 tab-title text-left">
                what you need to <Mark className="wipe">know</Mark>
              </h2>
            </div>
          </div>

          <Separator
            orientation="vertical"
            className="mx-auto hidden w-px self-stretch xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:block"
          />

          <div
            className="reveal-fade min-w-0 pt-10 xl:col-start-1 xl:row-start-2"
            style={{ '--n': 1 } as CSSProperties}
          >
            <div className="max-w-[34em] space-y-5 text-[clamp(1.12rem,1.55vw,1.3rem)] leading-[1.48] tracking-[-.01em]">
              <p className="text-[clamp(1.65rem,2.6vw,2.3rem)] font-medium leading-[1.14] tracking-[-.03em]">
                Hi, I&apos;m Denessa — a Kuala Lumpur-based creator with a{' '}
                <Highlighter action="underline" color="#1d64d8" strokeWidth={2}>
                  strategist&apos;s brain
                </Highlighter>
                .
              </p>
              <p>
                I make travel, beauty and fashion content that looks beautiful and gives people a{' '}
                <Highlighter action="highlight" color="#d9bd63" iterations={1}>
                  reason to stop scrolling
                </Highlighter>
                . From the first hook to the final cut, I make the whole thing feel easy.
              </p>
            </div>

            <Jump
              to="contact"
              onGo={() => onTopic('Something else')}
              className="group mt-7 inline-flex items-center gap-3 font-serif text-[clamp(1.8rem,3.2vw,2.6rem)] italic leading-none tracking-[-.02em]"
            >
              <span className="bg-[linear-gradient(var(--color-marker),var(--color-marker))] bg-[length:100%_58%] bg-[position:0_78%] bg-no-repeat pr-1 transition-colors">
                Let&apos;s make something you&apos;ll love
              </span>
              <ArrowRight className="size-7 shrink-0 transition-transform group-hover:translate-x-1.5" />
            </Jump>
          </div>

          <div className="reveal mt-14 flex items-end border-b border-ink/15 pb-4 xl:col-start-3 xl:row-start-1 xl:mt-0">
            <h2 className="h2 tab-title text-left">
              services i <Mark className="wipe">provide</Mark>
            </h2>
          </div>

          <div
            className="reveal min-w-0 pt-8 xl:col-start-3 xl:row-start-2 xl:pt-10"
            style={{ '--n': 1 } as CSSProperties}
          >
            <ServicesSplay onTopic={onTopic} />
            <p className="mx-auto mt-3 max-w-[30em] text-center text-[15px] leading-snug text-soft">
              Not sure what you need?{' '}
              <Jump
                to="contact"
                onGo={() => onTopic('Something else')}
                className="font-semibold text-ink underline decoration-bubble decoration-2 underline-offset-4 hover:text-bubble"
              >
                Tell me the goal →
              </Jump>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
