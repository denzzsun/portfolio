import type { CSSProperties } from 'react'
import { Dock } from '@/components/dock'
import { Jump } from '@/components/jump'
import { Button } from '@/components/ui/button'
import { Mark, Sel, Window } from '@/components/window'
import { services } from '@/lib/content'
import { cn, media, wrap } from '@/lib/utils'

export function Services({ onTopic }: { onTopic: (topic: string) => void }) {
  return (
    <section
      id="services"
      data-nav="services"
      data-sky
      tabIndex={-1}
      className="relative overflow-x-clip bg-linear-to-b from-white from-35% to-white/0 to-80%"
    >
      <div className={cn(wrap, 'relative pt-24 md:pt-28')}>
        <h2 className="h2 text-center">
          <Mark className="wipe">services</Mark> i provide.
        </h2>
        <ul className="relative z-10 mx-auto mt-10 grid max-w-[1000px] gap-6 md:mt-12 md:grid-cols-3 lg:gap-8">
          {services.map((service, index) => (
            <li
              key={service.title}
              className="stack reveal"
              style={{ '--n': index, '--i': index } as CSSProperties}
            >
              <Window className="flex h-full flex-col rounded-[26px]">
                <div className="flex flex-1 flex-col items-center px-5 pb-8 pt-6 lg:px-6">
                  <span aria-hidden className="text-[52px] leading-none">
                    {service.icon}
                  </span>
                  <h3 className="mt-4">
                    <Sel className="pixel px-2 text-[clamp(1.250rem,1.950vw,1.600rem)] uppercase leading-[1.450] max-md:text-[1.700rem]">
                      {service.title}
                    </Sel>
                  </h3>
                  <ul className="mb-7 mt-6 list-disc space-y-3.5 self-stretch pl-6 text-[18px] leading-snug">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Button asChild variant="select" className="mt-auto min-h-13 px-10">
                    <Jump
                      to={service.to}
                      onGo={() => service.to === 'contact' && onTopic(service.title)}
                    >
                      Select
                      <span className="sr-only"> {service.title}</span>
                    </Jump>
                  </Button>
                </div>
              </Window>
            </li>
          ))}
        </ul>
        <div className="h-44 md:h-[23vw] xl:h-24" />
      </div>
      <img
        src={media('mirror.webp')}
        alt="Denessa taking a mirror photo behind her laptop"
        width={539}
        height={809}
        loading="lazy"
        className="pointer-events-none absolute bottom-[calc(7vw+18px)] right-0 w-[130px] md:bottom-0 md:w-[22vw] xl:w-[clamp(320px,25vw,380px)]"
      />
      <div className="relative z-10 mx-auto w-[82%] pb-4 md:w-[56%] md:max-w-[680px] md:pb-7">
        <Dock />
      </div>
    </section>
  )
}
