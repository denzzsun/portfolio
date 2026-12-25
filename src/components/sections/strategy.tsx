import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionTitle } from '@/components/ui/section-title'
import { Mark } from '@/components/window'
import { cn, media, wrap } from '@/lib/utils'

function StrategyStats() {
  return (
    <div
      role="img"
      aria-label="Kage Media grew from 200+ to 3.9k followers in 4 months. One video reached 250k views, with 13K likes in 3 days."
      className="flex size-full flex-col justify-center overflow-hidden bg-white/90 p-4 sm:p-5"
    >
      <p className="w-fit font-serif text-[clamp(3.3rem,7vw,5.7rem)] italic leading-none">
        <Mark>3.9k</Mark>
      </p>
      <p className="mt-3 text-[16px] font-semibold leading-[1.25] sm:text-[17px]">
        followers, up from 200+ in 4 months
      </p>
      <p className="mt-3 text-[14px] leading-[1.4] sm:text-[15px]">
        250k views on a single video, with 13K likes in 3 days
      </p>
    </div>
  )
}

export function Strategy() {
  return (
    <section
      id="strategy"
      data-nav="work"
      tabIndex={-1}
      className="overflow-x-clip"
    >
      <div className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}>
        <div className="reveal">
          <SectionTitle
            sub="Kage Media Japan"
            className="[&_h2]:text-[clamp(2.300rem,5vw,4rem)]"
          >
            Social Media Strategy
          </SectionTitle>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1060px] items-center gap-10 md:grid-cols-[.72fr_1.35fr] md:gap-[5%]">
          <a
            href="https://www.instagram.com/kagemediajapan/"
            target="_blank"
            rel="noreferrer"
            aria-label="Open Kage Media Japan on Instagram"
            className="reveal group mx-auto block w-full max-w-[300px] rounded-card outline-offset-4 md:sticky md:top-24"
          >
            <img
              src={media('kage.webp')}
              alt="The Kage Media Instagram page, showing 3,902 followers"
              width={562}
              height={886}
              loading="lazy"
              decoding="async"
              className="w-full rounded-card shadow-card transition-transform duration-300 group-hover:-translate-y-1.5"
            />
          </a>
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div className="reveal h-[260px] overflow-hidden rounded-card border-[1.5px] border-ink/15 shadow-card sm:h-[460px]">
              <StrategyStats />
            </div>
            <Accordion
              type="single"
              collapsible
              className="reveal self-start rounded-card border-[1.5px] border-ink/15 bg-white px-4 shadow-card"
            >
              <AccordionItem value="result">
                <AccordionTrigger>Result</AccordionTrigger>
                <AccordionContent>
                  Grew Kage from 200+ to 3.9k followers in 4 months — fully organic, no paid ads.
                  One video hit 250k views and 13K likes in 3 days.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="big-idea">
                <AccordionTrigger>The big idea</AccordionTrigger>
                <AccordionContent>
                  Make Kage the go-to name for hands-on Japanese craft and martial arts in Kansai.
                  Let the masters, students and craft do the talking. Build trust and curiosity, not
                  a sales pitch.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="work-completed">
                <AccordionTrigger>What I actually did</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-1.5 pl-6">
                    <li>Brand voice: short, human and a little curious.</li>
                    <li>
                      Four content pillars: A Master&apos;s Perspective, Student&apos;s Experience,
                      Myth Busting, and Behind the Blade.
                    </li>
                    <li>Weekly calendar across Instagram, TikTok, YouTube Shorts and X.</li>
                    <li>Filming briefs and interview questions for every reel.</li>
                    <li>Monthly analytics with month-over-month comparisons.</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="method">
                <AccordionTrigger>The method</AccordionTrigger>
                <AccordionContent>
                  <ol className="list-decimal space-y-1.5 pl-6">
                    <li>Find what the audience is already curious about.</li>
                    <li>Plan a monthly calendar around recurring series.</li>
                    <li>Produce with clear briefs and interviews.</li>
                  </ol>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  )
}
