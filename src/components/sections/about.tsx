import type { ReactNode } from 'react'
import { TypingAnimation } from '@/components/ui/typing-animation'
import { Cursor, Mark, Sel } from '@/components/window'
import { skills, tools } from '@/lib/content'
import { cn, media, wrap } from '@/lib/utils'

const facts: [string, ReactNode][] = [
  [
    '#ea4b50',
    <>
      <Sel>6 years</Sel>
      of experience in content creation, social media management &amp; strategy &amp; influencer
      marketing.
    </>,
  ],
  [
    '#fce76a',
    <>
      Trusted by
      <Sel>30+ Global brands</Sel>
      across different niches.
    </>,
  ],
  [
    '#97cc3c',
    <>
      Delivered
      <Sel>3M+ views organically.</Sel>
    </>,
  ],
]

export function About() {
  return (
    <section id="about" data-nav="about" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-20 pt-24 md:pb-28 md:pt-28')}>
        <h2 className="h2 text-center">
          what you need to <Mark className="wipe">know</Mark>
        </h2>
        <div className="mt-10 grid items-start gap-16 md:mt-14 md:grid-cols-[1.050fr_1fr] md:gap-[7%]">
          <div className="@container relative order-2 mx-auto w-full max-w-[300px] self-center md:order-1 md:max-w-[400px]">
            <div className="relative pt-[26cqw]">
              <svg
                aria-hidden
                viewBox="0 0 522 130"
                className="absolute inset-x-0 top-[18.500cqw] w-full"
              >
                <defs>
                  <linearGradient id="back" x2="0" y2="1">
                    <stop stopColor="#5fabe0" />
                    <stop offset="1" stopColor="#3f8bcb" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 130V36A36 36 0 0 1 36 0H146C178 0 190 39 226 39H488A34 34 0 0 1 522 73V130Z"
                  fill="url(#back)"
                />
              </svg>
              <div className="relative mt-[7cqw] grid grid-cols-[.72fr_1fr] rounded-[8cqw] bg-linear-to-b from-[#78c6f1] to-[#5cabdd] px-[6cqw] pb-[7cqw] pt-[8cqw]">
                <ul className="pixel self-center space-y-[3.600cqw] pr-2 text-[clamp(15px,4.700cqw,19px)] uppercase leading-tight">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <ul className="pixel space-y-[3cqw] border-l-[3px] border-dashed border-[#ea4b50] pl-[4cqw] text-[clamp(15px,4.700cqw,19px)] uppercase leading-tight">
                  {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
              {/* The photo ends partway through the lower shoe, so the arrow is placed against the photo to hide that edge at every size. */}
              <div className="pointer-events-none absolute -right-[3cqw] -top-[3.500cqw] w-[46cqw] md:-right-[13cqw]">
                <img
                  src={media('sitting.webp')}
                  alt="Denessa in sunglasses, sitting on the edge of the folder"
                  width={916}
                  height={1082}
                  loading="lazy"
                  className="w-full"
                />
                <Cursor className="absolute left-[53.200%] top-[89.700%] w-[16%] animate-none!" />
              </div>
            </div>
            <p className="mt-5 text-center">
              <Sel className="px-3 text-[clamp(1.300rem,1.800vw,1.500rem)] font-medium leading-tight tracking-[-.03em]">
                tools &amp; skills
              </Sel>
            </p>
          </div>
          <div className="order-1 md:order-2 md:pt-6">
            <div className="max-w-[34em] space-y-6 text-[clamp(1.150rem,1.700vw,1.350rem)] leading-[1.450] tracking-[-.01em]">
              <TypingAnimation as="p" typeSpeed={25}>
                Hi, I'm Denessa! I'm a Kuala Lumpur-based travel, lifestyle, beauty and fashion
                creator with a background in social media/creative strategy.
              </TypingAnimation>
              <TypingAnimation as="p" typeSpeed={25} delay={300}>
                I make content that looks beautiful and gives people a reason to stop scrolling.
              </TypingAnimation>
            </div>
            <p className="mt-7 text-[clamp(1.900rem,3.400vw,2.700rem)] leading-tight">
              <Mark>Let's create something you'll love!</Mark>
            </p>
            <ul className="pixel mt-8 space-y-6 text-[24px] leading-[1.400]">
              {facts.map(([color, text]) => (
                <li key={color} className="flex items-start gap-3">
                  <i
                    aria-hidden
                    className="mt-0.5 size-7 shrink-0 rounded-full"
                    style={{ background: color }}
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
