import { motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { RotatingVideoGallery } from '@/components/mellow/rotating-video-gallery'
import { WordReveal } from '@/components/mellow/word-reveal'
import { VideoRingCard } from '@/components/video-ring-card'
import { VideoLightbox } from '@/components/video-lightbox'
import { Mark, Sel } from '@/components/window'
import { clips, type Clip } from '@/lib/content'
import { useMediaQuery } from '@/lib/use-media-query'
import { cn } from '@/lib/utils'

type Chapter = {
  id: string
  title: string
  step: string
  sub: string
  blurb: string
  list: Clip[]
}

const chapters: Chapter[] = [
  {
    id: 'travel',
    title: 'travel',
    step: 'Travel',
    sub: 'vlogs + trends',
    blurb: 'New cities, new eyes, and Reels that make people want to book the flight.',
    list: clips.travel,
  },
  {
    id: 'beauty',
    title: 'beauty',
    step: 'Beauty',
    sub: 'ugc + events',
    blurb: 'Where I started. Real textures, real application, real results.',
    list: clips.beauty,
  },
  {
    id: 'fashion',
    title: 'fashion',
    step: 'Fashion',
    sub: 'trendy',
    blurb: 'Fast, styled and built to move at the speed of the feed.',
    list: clips.fashion,
  },
  {
    id: 'food',
    title: 'food',
    step: 'Food',
    sub: 'taste + trends',
    blurb: 'Taste-led reels that make every dish look worth the trip.',
    list: clips.food,
  },
]

const ringSizes = {
  compactShort: { width: 128, height: 224, gap: 24 },
  compact: { width: 142, height: 250, gap: 28 },
  wideShort: { width: 178, height: 306, gap: 44 },
  wide: { width: 204, height: 352, gap: 50 },
  mediumShort: { width: 152, height: 280, gap: 36 },
  medium: { width: 168, height: 312, gap: 40 },
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

function AnimatedChapterTitle({ text, compact, short }: { text: string; compact: boolean; short: boolean }) {
  const reduced = useReducedMotion()
  const size = short
    ? compact
      ? 'text-[3.5rem]'
      : 'text-[clamp(4rem,8vw,6rem)]'
    : compact
      ? 'text-[clamp(4.4rem,18vw,6rem)]'
      : 'text-[clamp(4.25rem,8vw,7.25rem)]'

  return (
    <h3 aria-label={text} className={cn('mt-2 font-serif italic leading-[.82] tracking-[-.04em] text-ink', size)}>
      {[...text].map((character, index) => (
        <motion.span
          key={`${text}-${index}`}
          aria-hidden
          className="inline-block"
          initial={reduced ? false : { x: -72, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.16, 0.84, 0.3, 1], delay: index * 0.045 }}
        >
          {character}
        </motion.span>
      ))}
    </h3>
  )
}

export function VideoWorld() {
  const isCompactLayout = useMediaQuery('(max-width: 1023px)')
  const isWideLayout = useMediaQuery('(min-width: 1280px)')
  const isShortViewport = useMediaQuery('(max-height: 720px)')
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [frontVideoIndex, setFrontVideoIndex] = useState(0)
  const [clipSelectedForPlayback, setClipSelectedForPlayback] = useState<Clip | null>(null)
  const sectionScrollContainerRef = useRef<HTMLDivElement>(null)
  const chapterRevealProgress = useMotionValue(0)

  useEffect(() => {
    const scrollableSectionElement = sectionScrollContainerRef.current
    if (!scrollableSectionElement) return
    let frame = 0
    const update = () => {
      frame = 0
      const distance = scrollableSectionElement.offsetHeight - window.innerHeight
      if (distance <= 0) return
      const scrollProgress = clamp01(-scrollableSectionElement.getBoundingClientRect().top / distance)
      const chapterProgressPosition = scrollProgress * chapters.length
      const next = Math.min(chapters.length - 1, Math.floor(chapterProgressPosition))
      setActiveChapterIndex((previous) => (previous === next ? previous : next))
      chapterRevealProgress.set(clamp01(chapterProgressPosition - next))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapterRevealProgress])

  useEffect(() => {
    setFrontVideoIndex(0)
  }, [activeChapterIndex])

  const activeChapter = chapters[activeChapterIndex]
  const videoRingDimensions = isCompactLayout
    ? isShortViewport
      ? ringSizes.compactShort
      : ringSizes.compact
    : isWideLayout
      ? isShortViewport
        ? ringSizes.wideShort
        : ringSizes.wide
      : isShortViewport
        ? ringSizes.mediumShort
        : ringSizes.medium

  return (
    <section id="video-world" data-nav="work" tabIndex={-1} className="relative">
      <div ref={sectionScrollContainerRef} className="relative h-[180svh]">
        {chapters.map((item, index) => (
          <span
            key={item.id}
            id={item.id}
            aria-hidden
            className="pointer-events-none absolute left-0"
            style={{ top: `${index * (80 / 180 / chapters.length) * 100}%` }}
          />
        ))}

        <div className="sticky top-0 isolate h-svh overflow-hidden">
          <div className="relative z-10 mx-auto flex h-full max-w-[1320px] flex-col px-4 pb-4 pt-20 md:px-10 md:pb-7 md:pt-24">
            <div className="grid min-h-0 flex-1 grid-cols-1 content-center items-center gap-2 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-[5%]">
              <div className="reveal relative z-10 min-w-0 lg:max-w-[28rem]">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -inset-x-12 -inset-y-16 -z-10 bg-[radial-gradient(closest-side,#f4f2ede0,transparent)]"
                />
                <p className="mb-1 w-fit">
                  <Mark className="kicker">Content Creation</Mark>
                </p>
                <AnimatedChapterTitle text={activeChapter.title} compact={isCompactLayout} short={isShortViewport} />
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <span className="pixel text-[clamp(1.3rem,2.2vw,1.75rem)] uppercase leading-none tracking-[.06em] text-ink">
                    {activeChapterIndex + 1}/{chapters.length}
                  </span>
                  <Sel className="pixel px-2.5 py-0.5 text-[clamp(1.05rem,2vw,1.35rem)] uppercase leading-[1.25]">
                    {activeChapter.sub}
                  </Sel>
                </div>
                {!isShortViewport && (
                  <WordReveal
                    text={activeChapter.blurb}
                    progress={chapterRevealProgress}
                    fromOpacity={0.18}
                    className="mt-4 max-w-[26em] text-[clamp(1.02rem,1.55vw,1.35rem)] font-medium leading-[1.3] tracking-[-.02em] lg:max-w-[24rem] xl:max-w-[28rem]"
                  />
                )}
              </div>

              <div
                className="reveal relative mx-auto min-w-0 w-full max-w-[700px]"
                style={{ '--n': 1 } as CSSProperties}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[44%] w-[64%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,#ffffff59,transparent)]"
                />
                <RotatingVideoGallery
                  items={activeChapter.list.map((clip, index) => (
                    <VideoRingCard
                      key={clip.id}
                      clip={clip}
                      index={index}
                      total={activeChapter.list.length}
                      active={frontVideoIndex === index}
                      onPlay={setClipSelectedForPlayback}
                      delay={(activeChapterIndex * 111 + index * 167) % 420}
                    />
                  ))}
                  cardWidth={videoRingDimensions.width}
                  cardHeight={videoRingDimensions.height}
                  gap={videoRingDimensions.gap}
                  automaticRotationDegreesPerSecond={5.76}
                  startAngle={-12}
                  resetKey={activeChapter.id}
                  onFrontChange={setFrontVideoIndex}
                  label={`${activeChapter.step} reels — drag to spin, tap to play`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <VideoLightbox clip={clipSelectedForPlayback} onClose={() => setClipSelectedForPlayback(null)} />
    </section>
  )
}
