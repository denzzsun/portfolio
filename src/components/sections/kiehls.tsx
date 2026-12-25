import { Note, Row } from '@/components/note'
import { Phone } from '@/components/phone'
import { NumberTicker } from '@/components/ui/number-ticker'
import { Mark, Sel } from '@/components/window'
import { clips } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

export function Kiehls() {
  return (
    <section
      id="kiehls"
      data-nav="work"
      tabIndex={-1}
      className="bg-linear-to-b from-[#a0c1ed] to-white to-60%"
    >
      <div className={cn(wrap, 'pb-20 pt-24 md:pt-28')}>
        <div className="mx-auto max-w-[1140px]">
          <h2 className="text-center text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none">
            <Mark className="wipe">Kiehl's</Mark>
          </h2>
          <div className="relative mx-auto mt-12 grid max-w-[320px] grid-cols-2 gap-x-7 gap-y-9 px-2 sm:max-w-[800px] sm:grid-cols-4 sm:gap-x-[5%]">
            <span
              aria-hidden
              className="absolute -left-4 -top-9 z-10 -rotate-12 text-[clamp(2.800rem,4.500vw,3.800rem)] leading-none drop-shadow-lg"
            >
              📷
            </span>
            {clips.kiehls.map((clip, index) => (
              <Phone key={clip.id} clip={clip} n={index} caption={false} />
            ))}
          </div>
          <div className="mx-auto mt-14 grid max-w-[880px] items-start gap-9 md:grid-cols-[.8fr_1fr] md:gap-[6%]">
            <div>
              <h3>
                <Sel className="px-3 text-[clamp(1.700rem,2.700vw,2.100rem)] font-medium leading-tight">
                  UGC Creation
                </Sel>
              </h3>
              <ul className="mt-6 space-y-3.5 text-[clamp(1.120rem,1.500vw,1.250rem)] font-medium leading-snug tracking-[-.02em]">
                <li className="flex gap-3">
                  <i aria-hidden className="mt-0.5 size-6 shrink-0 rounded-full bg-[#ea4b50]" />
                  <span>
                    <NumberTicker value={1} />
                    M+ views on top performing viral content
                  </span>
                </li>
                <li className="flex gap-3">
                  <i
                    aria-hidden
                    className="mt-0.5 size-6 shrink-0 rounded-full bg-marker ring-1 ring-[#d9c23e]"
                  />
                  <span>
                    <NumberTicker value={20} />% average engagement rate
                  </span>
                </li>
              </ul>
            </div>
            <Note title="Retainer Scope & Impact">
              <Row title="Volume">
                1-2 reels a month, cross-posted on TikTok &amp; Instagram, on a short-term retainer
                for 3 months.
              </Row>
              <Row title="Solo Execution">
                Solely responsible for the entire production cycle, from initial scripting to final
                CapCut editing.
              </Row>
              <Row title="Viral Engineering">
                Leveraging trend analysis to create high-retention hooks leading to a peak reach of
                1M+ views.
              </Row>
              <Row title="Aesthetic Curation">
                Maintaining Kiehl's visual identity through professional mobile cinematography,
                lighting and editing.
              </Row>
            </Note>
          </div>
        </div>
      </div>
    </section>
  )
}
