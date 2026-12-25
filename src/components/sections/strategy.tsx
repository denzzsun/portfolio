import { Note, Row } from '@/components/note'
import { SectionTitle } from '@/components/ui/section-title'
import { Mark } from '@/components/window'
import { cn, media, wrap } from '@/lib/utils'

function StrategyStats() {
  return (
    <div
      role="img"
      aria-label="Kage Media grew from 200+ to 3.9k followers in 4 months. One video reached 250k views, with 13K likes in 3 days."
      className="aspect-[800/760] overflow-hidden rounded-2xl bg-[#a9cbf2]"
    >
      <div className="flex size-full flex-col justify-center p-7">
        <p className="w-fit font-serif text-[clamp(5rem,11vw,8rem)] italic leading-none">
          <Mark>3.9k</Mark>
        </p>
        <p className="mt-3 text-[20px] font-semibold">followers, up from 200+ in 4 months</p>
        <p className="mt-4 text-[19px]">250k views on a single video, with 13K likes in 3 days</p>
      </div>
    </div>
  )
}

export function Strategy() {
  return (
    <section
      id="strategy"
      data-nav="work"
      tabIndex={-1}
      className="overflow-x-clip bg-linear-to-b from-white from-30% to-[#9dbfec]"
    >
      <div className={cn(wrap, 'pb-24 pt-24 md:pt-28')}>
        <SectionTitle
          sub="Kage Media Japan"
          className="[&_h2]:text-[clamp(2.300rem,5vw,4rem)]"
        >
          Social Media Strategy
        </SectionTitle>
        <div className="mx-auto mt-12 grid max-w-[880px] items-start gap-10 md:grid-cols-[.8fr_1fr] md:gap-[6%]">
          <img
            src={media('kage.webp')}
            alt="The Kage Media Instagram page, showing 3,902 followers"
            width={562}
            height={886}
            loading="lazy"
            decoding="async"
            className="reveal mx-auto w-full max-w-[320px] rounded-xl shadow-[0_26px_44px_-18px_#1f3c7080] md:sticky md:top-24"
          />
          <div className="space-y-6">
            <StrategyStats />
            <Note title="Retainer Scope & Impact">
              <Row open title="Result">
                Grew the account from 200+ to 3.9k followers in 4 months, entirely organically,
                with no paid ads, and garnered 250k views on a single video with 13K likes in 3
                days.
              </Row>
              <Row title="Vision">
                Build Kage into the go-to brand for authentic, hands-on Japanese craft and martial
                arts experiences in Kansai, by letting the masters, students and the craft itself
                tell the story. The focus is on trust and curiosity, not selling.
              </Row>
              <Row title="Strategic Execution">
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Defined the brand voice: short, human and curious.</li>
                  <li>
                    Built four content pillars: A Master's Perspective, Student's Experience, Myth
                    Busting, and Behind the Blade.
                  </li>
                  <li>
                    Planned a weekly posting schedule across Instagram, TikTok, YouTube Shorts and
                    X.
                  </li>
                  <li>Wrote filming briefs and interview questions for each reel.</li>
                  <li>Worked with the client on feedback to keep content accurate.</li>
                  <li>Produced monthly analytics reports with month-over-month comparisons.</li>
                </ul>
              </Row>
              <Row title="Methodology">
                <ol className="list-decimal space-y-1.5 pl-6">
                  <li>Research what the audience is curious about.</li>
                  <li>Plan a monthly calendar around recurring series.</li>
                  <li>Produce with clear briefs and interviews.</li>
                </ol>
              </Row>
            </Note>
          </div>
        </div>
      </div>
    </section>
  )
}
