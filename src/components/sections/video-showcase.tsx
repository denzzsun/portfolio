import type { ReactNode } from 'react'
import { Phones } from '@/components/phone'
import { SectionTitle } from '@/components/ui/section-title'
import { Bubble } from '@/components/window'
import { clips, type Clip } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

type VideoShowcaseProps = {
  id: string
  title: string
  sub: string
  before?: string
  list: Clip[]
  what: string
  className?: string
  bubble?: ReactNode
}

function VideoShowcase({
  id,
  title,
  sub,
  before,
  list,
  what,
  className,
  bubble,
}: VideoShowcaseProps) {
  return (
    <section id={id} data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pt-24', className)}>
        <SectionTitle sub={sub} before={before}>
          {title}
        </SectionTitle>
        <Phones list={list} what={what} />
        {bubble}
      </div>
    </section>
  )
}

export function ContentSection() {
  return (
    <VideoShowcase
      id="content"
      title="Content Creation"
      sub="across niches."
      list={clips.content}
      what="brand videos"
      className="pb-20 md:pt-28"
      bubble={
        <Bubble side="right" className="mx-auto mt-12 lg:mr-[8%]">
          I create relatable, ready-to-post content for beauty, fashion, lifestyle and travel
          brands. Each video shows your product in real life, so customers can see how it looks,
          how it works and why they'd want it.
        </Bubble>
      }
    />
  )
}

export function TravelSection() {
  return (
    <VideoShowcase
      id="travel"
      title="travel vlogs"
      sub="vlogs + trends."
      before="✈️"
      list={clips.travel}
      what="trips"
      className="pb-16"
      bubble={
        <Bubble side="left" className="mt-12 lg:ml-[4%]">
          Traveling is one of the reasons that made me who I am today. It taught me a lot, and
          because of that I create Reels and vlogs to show new audiences and businesses what's
          possible around the world. ✈️
        </Bubble>
      }
    />
  )
}

export function BeautySection() {
  return (
    <VideoShowcase
      id="beauty"
      title="beauty"
      sub="ugc + events"
      before="✨"
      list={clips.beauty}
      what="beauty videos"
      className="pb-16"
      bubble={
        <Bubble side="left" className="mt-12 lg:ml-[4%]">
          Beauty was how I started my career in content creation. It was something I felt confident
          about. Real textures, real application, real results: beauty content that helps customers
          buy with confidence.
        </Bubble>
      }
    />
  )
}

export function FashionSection() {
  return (
    <VideoShowcase
      id="fashion"
      title="fashion"
      sub="trendy"
      list={clips.fashion}
      what="fashion videos"
      className="pb-24"
    />
  )
}
