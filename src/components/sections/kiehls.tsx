import { useState, type CSSProperties } from 'react'
import { RotatingVideoGallery } from '@/components/mellow/rotating-video-gallery'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { VideoRingCard } from '@/components/video-ring-card'
import { NumberTicker } from '@/components/ui/number-ticker'
import { VideoLightbox } from '@/components/video-lightbox'
import { Mark, Sel } from '@/components/window'
import { clips, type Clip } from '@/lib/content'
import { useMediaQuery } from '@/lib/use-media-query'
import { cn, wrap } from '@/lib/utils'

export function Kiehls() {
  const isCompactLayout = useMediaQuery('(max-width: 767px)')
  const [clipSelectedForPlayback, setClipSelectedForPlayback] = useState<Clip | null>(null)
  const [frontVideoIndex, setFrontVideoIndex] = useState(0)
  const kiehlsVideoClips = clips.kiehls

  return (
    <section
      id="kiehls"
      data-nav="work"
      tabIndex={-1}
      className="relative overflow-x-clip"
    >
      <div className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}>
        <div className="mx-auto max-w-[1160px]">
          <header className="reveal text-center">
            <p className="kicker text-ink/75">highlight</p>
            <h2 className="mt-3 text-[clamp(4.5rem,12vw,9.5rem)] leading-[.86]">
              <Mark className="wipe">Kiehl&apos;s</Mark>
            </h2>
            <p className="mx-auto mt-5 max-w-[31em] text-[clamp(1.2rem,2.1vw,1.65rem)] font-medium leading-[1.28] tracking-[-.02em]">
              One skincare retainer. <Sel>1M+ views</Sel> on a single reel.{' '}
              <span className="font-serif text-[1.2em] italic">No paid push.</span>
            </p>
          </header>

          <div className="mt-10 grid items-center gap-10 md:mt-12 md:grid-cols-[1.04fr_.96fr] md:gap-[5%]">
            <div
              className="reveal relative min-w-0"
              style={{ '--n': 1 } as CSSProperties}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[48%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#5f97dc59,transparent)]"
              />
              <RotatingVideoGallery
                items={kiehlsVideoClips.map((clip, index) => (
                  <VideoRingCard
                    key={clip.id}
                    clip={clip}
                    index={index}
                    total={kiehlsVideoClips.length}
                    active={frontVideoIndex === index}
                    onPlay={setClipSelectedForPlayback}
                    delay={index * 90}
                  />
                ))}
                cardWidth={isCompactLayout ? 172 : 214}
                cardHeight={isCompactLayout ? 300 : 372}
                gap={isCompactLayout ? 34 : 52}
                automaticRotationDegreesPerSecond={6.48}
                startAngle={-22}
                onFrontChange={setFrontVideoIndex}
                label="Kiehl's reels — drag to spin, tap to play"
              />
            </div>

            <div className="reveal min-w-0" style={{ '--n': 2 } as CSSProperties}>
              <h3>
                <Sel className="px-3 text-[clamp(1.7rem,2.7vw,2.15rem)] font-medium leading-tight">
                  UGC Creation
                </Sel>
              </h3>
              <ul className="mt-6 space-y-3.5 text-[clamp(1.1rem,1.5vw,1.25rem)] font-medium leading-snug tracking-[-.02em]">
                <li className="flex gap-3">
                  <i aria-hidden className="mt-0.5 size-6 shrink-0 rounded-full bg-[#ea4b50]" />
                  <span>
                    <NumberTicker value={1} />
                    M+ views on top-performing viral content
                  </span>
                </li>
                <li className="flex gap-3">
                  <i
                    aria-hidden
                    className="mt-0.5 size-6 shrink-0 rounded-full bg-marker ring-1 ring-[#b69d4e]"
                  />
                  <span>
                    <NumberTicker value={20} />% average engagement rate
                  </span>
                </li>
              </ul>
              <p className="mt-6 text-[17px] leading-relaxed">
                Solo from first script to final cut. I turned Kiehl&apos;s product benefits into
                scroll-stopping little stories — and one of them went properly viral. No agency
                hand-off, no fuss.
              </p>
              <Accordion
                type="single"
                collapsible
                className="mt-6 rounded-card border-[1.5px] border-ink/15 bg-white px-4 shadow-card"
              >
                <AccordionItem value="retainer-ask">
                  <AccordionTrigger>The ask</AccordionTrigger>
                  <AccordionContent>
                    1–2 reels a month for 3 months, cross-posted to TikTok &amp; Instagram.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="solo-execution">
                  <AccordionTrigger>Solo execution</AccordionTrigger>
                  <AccordionContent>
                    Script, shoot, light, edit, caption. All me, all in CapCut.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="why-it-worked">
                  <AccordionTrigger>Why it worked</AccordionTrigger>
                  <AccordionContent>
                    Trend-led hooks, real skin texture, and a reason to keep watching. Peak reach:
                    1M+ views.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="the-look">
                  <AccordionTrigger>The look</AccordionTrigger>
                  <AccordionContent>
                    Clean, glowy and unmistakably Kiehl&apos;s — professional mobile cinematography
                    with a very steady hand.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
      <VideoLightbox clip={clipSelectedForPlayback} onClose={() => setClipSelectedForPlayback(null)} />
    </section>
  )
}
