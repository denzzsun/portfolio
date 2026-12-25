import { Check, ChevronLeft, CircleEllipsis, Copy, Mail, Share } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Dock } from './components/dock'
import { CountUp, Row, Words } from './components/motion'
import { Phone, Phones } from './components/phone'
import { Sky } from './components/sky'
import { Button } from './components/ui/button'
import { MarqueeLens } from './components/ui/marquee-lens'
import { Bubble, Cursor, Mark, Photo, Sel, Window } from './components/window'
import { clips, EMAIL, logos, nav, proof, services, skills, tools } from './lib/content'
import { cn, media } from './lib/utils'

const Growth = lazy(() => import('./components/growth'))
const i = (n: number) => ({ '--i': n }) as CSSProperties
const order = (n: number) => ({ '--n': n }) as CSSProperties

function goTo(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
  el.focus({ preventScroll: true })
  try { history.replaceState(null, '', `#${id}`) } catch { /* not allowed inside some previews */ }
}
// A real link (works before scripts load) that scrolls smoothly once they have.
function Jump({ to, children, onGo, ...p }: { to: string; children: ReactNode; onGo?: () => void; className?: string; style?: CSSProperties; 'aria-current'?: 'true' }) {
  return <a href={`#${to}`} {...p} onClick={(e: MouseEvent) => { e.preventDefault(); onGo?.(); goTo(to) }}>{children}</a>
}

function useCurrentSection() {
  const [current, set] = useState('home')
  useEffect(() => {
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) set((e.target as HTMLElement).dataset.nav!) }, { rootMargin: '-45% 0px -54% 0px' })
    document.querySelectorAll('[data-nav]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return current
}

function Menu() {
  const current = useCurrentSection()
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-2 pt-2 md:px-6 md:pt-4">
      <nav aria-label="Main" className="mx-auto flex max-w-[1240px] items-center rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-10px_#1f3c7066] ring-1 ring-[#1f3c701f] md:pl-5">
        <Jump to="home" className="mr-auto hidden min-h-11 items-center text-[18px] font-semibold tracking-tight md:flex">Denessa Sun</Jump>
        {nav.map((n) => (
          <Jump key={n.id} to={n.id} aria-current={current === n.id ? 'true' : undefined}
            className="flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-xl px-1 text-[15px] font-medium transition-colors hover:bg-select aria-[current]:bg-marker md:flex-none md:px-5 md:text-[17px]">
            <span className="sm:hidden">{n.short ?? n.label}</span><span className="hidden sm:inline">{n.label}</span>
          </Jump>
        ))}
      </nav>
    </header>
  )
}

const wrap = 'mx-auto max-w-[1240px] px-4 md:px-6'
const letters = (word: string, from: number) => [...word].map((c, n) => <span key={n} className="boot-letter" style={i(n + from)}>{c}</span>)

function Hero() {
  const files = [['cafe', 'social media.jpg', 'strategy', 1909, 2576, 'object-[60%_78%]'], ['beauty', 'beauty.jpg', 'beauty', 1932, 2576, 'object-[50%_35%]'], ['travel', 'travel.jpg', 'travel', 1717, 2576, 'object-[70%_60%]']] as const
  return (
    <section id="home" data-nav="home" data-sky tabIndex={-1} className={cn(wrap, 'pb-20 pt-24 md:pt-28')}>
      <div className="grid gap-10 sm:grid-cols-[1.080fr_1fr] sm:gap-7">
        <div className="sm:pt-[5vw] xl:pt-16">
          <h1 aria-label="Denessa Sun" className="relative w-fit text-[clamp(5.200rem,28vw,9rem)] sm:text-[clamp(5rem,14.200vw,11.900rem)]">
            <span aria-hidden className="mark boot-mark block font-serif leading-[.92]">{letters('denessa', 0)}</span>
            <span aria-hidden className="relative -mr-[.12em] -mt-[.3em] block text-right text-[.8em] leading-[.9] tracking-[-.06em] sm:-mr-[.16em]">{letters('sun', 8)}<span className="boot-caret absolute -right-[.12em] top-[.12em] h-[.72em] w-[.05em] bg-bubble" /></span>
          </h1>
          <p className="mt-8 w-fit text-[clamp(1.300rem,2.500vw,2rem)] font-medium leading-[1.500] tracking-[-.03em] sm:pl-[8%]">
            your<Sel className="boot-sel" style={i(0)}>social media strategist</Sel>
            <span className="mt-1.5 block text-right">&amp;<Sel className="boot-sel" style={i(1)}>content creator</Sel></span>
          </p>
          <div className="mt-9 flex flex-wrap gap-3 sm:pl-[8%]">
            <Button asChild><Jump to="contact"><Mail /> Email me about a project</Jump></Button>
            <Button asChild variant="outline"><Jump to="work">See my work</Jump></Button>
          </div>
        </div>
        <div className="flex items-start gap-3 lg:gap-5">
          <div className="boot-window relative min-w-0 flex-1">
            <Window title="denessa.png" dots={false} className="float">
              <Photo eager name="hero" alt="Denessa in a cosy rustic café, holding a burgundy woven bag" w={1665} h={2576} sizes="(min-width: 1240px) 460px, (min-width: 640px) 38vw, 74vw" className="parallax aspect-[412/480] w-full object-cover object-[50%_62%]" />
            </Window>
            <Cursor className="absolute -bottom-6 right-1 w-11" />
          </div>
          <ul className="w-[74px] shrink-0 space-y-5 pt-1 lg:w-[88px] lg:space-y-7">
            {files.map(([img, name, to, w, h, crop]) => (
              <li key={img}>
                <Jump to={to} className="group block text-center">
                  <span className="mx-auto block w-[60px] bg-[#dcdcde] p-1 shadow-[0_8px_16px_-8px_#1f3c7080] group-hover:bg-marker lg:w-[70px]"><Photo name={img} alt="" w={w} h={h} sizes="70px" className={cn('aspect-[3/4] w-full object-cover', crop)} /></span>
                  <span className="mt-1.5 block text-[14px] font-medium leading-tight lg:text-[16px]">{name}</span>
                </Jump>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul aria-label="Results" className="mx-auto mt-16 grid max-w-[620px] gap-4 sm:grid-cols-2 lg:mt-14">
        {proof.map((p, n) => (
          <li key={p.to} className="reveal" style={order(n)}>
            <Jump to={p.to} className="pop block h-full rounded-2xl bg-white px-5 py-4 shadow-[0_14px_30px_-16px_#1f3c7099] hover:bg-marker">
              <strong className="block text-[24px] font-semibold leading-tight tracking-[-.02em]"><CountUp from={p.count[0]} to={p.count[1]} />{p.after}</strong>
              <span className="mt-1 block text-[17px] leading-snug">{p.text}</span>
            </Jump>
          </li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  const facts: [string, ReactNode][] = [
    ['#ea4b50', <><Sel>6 years</Sel>of experience in content creation, social media management &amp; strategy &amp; influencer marketing.</>],
    ['#fce76a', <>Trusted by<Sel>30+ Global brands</Sel>across different niches.</>],
    ['#97cc3c', <>Delivered<Sel>3M+ views organically.</Sel></>],
  ]
  return (
    <section id="about" data-nav="about" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-20 pt-24 md:pb-28 md:pt-28')}>
        <h2 className="h2 text-center">what you need to <Mark className="wipe">know</Mark></h2>
        <div className="mt-10 grid items-start gap-16 md:mt-14 md:grid-cols-[1.050fr_1fr] md:gap-[7%]">
        <div className="@container relative order-2 mx-auto w-full max-w-[300px] self-center md:order-1 md:max-w-[400px]">
          <div className="relative pt-[26cqw]">
            <svg aria-hidden viewBox="0 0 522 130" className="absolute inset-x-0 top-[18.500cqw] w-full"><defs><linearGradient id="back" x2="0" y2="1"><stop stopColor="#5fabe0" /><stop offset="1" stopColor="#3f8bcb" /></linearGradient></defs><path d="M0 130V36A36 36 0 0 1 36 0H146C178 0 190 39 226 39H488A34 34 0 0 1 522 73V130Z" fill="url(#back)" /></svg>
            <div className="relative mt-[7cqw] grid grid-cols-[.72fr_1fr] rounded-[8cqw] bg-linear-to-b from-[#78c6f1] to-[#5cabdd] px-[6cqw] pb-[7cqw] pt-[8cqw]">
              <ul className="pixel self-center space-y-[3.600cqw] pr-2 text-[clamp(15px,4.700cqw,19px)] uppercase leading-tight">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
              <ul className="pixel space-y-[3cqw] border-l-[3px] border-dashed border-[#ea4b50] pl-[4cqw] text-[clamp(15px,4.700cqw,19px)] uppercase leading-tight">{skills.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            {/* The photo ends partway through the lower shoe, so the arrow is placed against the photo to hide that edge at every size */}
            <div className="pointer-events-none absolute -right-[3cqw] -top-[3.500cqw] w-[46cqw] md:-right-[13cqw]">
              <img src={media('sitting.webp')} alt="Denessa in sunglasses, sitting on the edge of the folder" width={916} height={1082} loading="lazy" className="w-full" />
              <Cursor className="absolute left-[53.200%] top-[89.700%] w-[16%] animate-none!" />
            </div>
          </div>
          <p className="mt-5 text-center"><Sel className="px-3 text-[clamp(1.300rem,1.800vw,1.500rem)] font-medium leading-tight tracking-[-.03em]">tools &amp; skills</Sel></p>
        </div>
        <div className="order-1 md:order-2 md:pt-6">
          <div className="max-w-[34em] space-y-6 text-[clamp(1.150rem,1.700vw,1.350rem)] leading-[1.450] tracking-[-.01em]">
            <Words>Hi, I'm Denessa! I'm a Kuala Lumpur-based travel, lifestyle, beauty and fashion creator with a background in social media/creative strategy.</Words>
            <Words>I make content that looks beautiful and gives people a reason to stop scrolling.</Words>
          </div>
          <p className="mt-7 text-[clamp(1.900rem,3.400vw,2.700rem)] leading-tight"><Mark>Let's create something you'll love!</Mark></p>
          <ul className="pixel mt-8 space-y-6 text-[24px] leading-[1.400]">
            {facts.map(([color, text]) => <li key={color} className="flex items-start gap-3"><i aria-hidden className="mt-0.5 size-7 shrink-0 rounded-full" style={{ background: color }} /><span>{text}</span></li>)}
          </ul>
        </div>
        </div>
      </div>
    </section>
  )
}

function Services({ onTopic }: { onTopic: (t: string) => void }) {
  return (
    <section id="services" data-nav="services" data-sky tabIndex={-1} className="relative overflow-x-clip bg-linear-to-b from-white from-35% to-white/0 to-80%">
      <div className={cn(wrap, 'relative pt-24 md:pt-28')}>
        <h2 className="h2 text-center"><Mark className="wipe">services</Mark> i provide.</h2>
        <ul className="relative z-10 mx-auto mt-10 grid max-w-[1000px] gap-6 md:mt-12 md:grid-cols-3 lg:gap-8">
          {services.map((s, n) => (
            <li key={s.title} className="stack reveal" style={{ '--n': n, '--i': n } as CSSProperties}>
              <Window className="flex h-full flex-col rounded-[26px]">
                <div className="flex flex-1 flex-col items-center px-5 pb-8 pt-6 lg:px-6">
                  <span aria-hidden className="text-[52px] leading-none">{s.icon}</span>
                  <h3 className="mt-4"><Sel className="pixel px-2 text-[clamp(1.250rem,1.950vw,1.600rem)] uppercase leading-[1.450] max-md:text-[1.700rem]">{s.title}</Sel></h3>
                  <ul className="mb-7 mt-6 list-disc space-y-3.5 self-stretch pl-6 text-[18px] leading-snug">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                  <Button asChild variant="select" className="mt-auto min-h-13 px-10"><Jump to={s.to} onGo={() => s.to === 'contact' && onTopic(s.title)}>Select<span className="sr-only"> {s.title}</span></Jump></Button>
                </div>
              </Window>
            </li>
          ))}
        </ul>
        <div className="h-44 md:h-[23vw] xl:h-24" />
      </div>
      {/* At the page's right edge, tucked behind the cards */}
      <img src={media('mirror.webp')} alt="Denessa taking a mirror photo behind her laptop" width={539} height={809} loading="lazy" className="pointer-events-none absolute right-0 bottom-[calc(7vw+18px)] w-[130px] md:w-[22vw] xl:w-[clamp(320px,25vw,380px)] md:bottom-0" />
      <div className="relative z-10 mx-auto w-[82%] pb-4 md:w-[56%] md:max-w-[680px] md:pb-7"><Dock /></div>
    </section>
  )
}

function Brands() {
  const row = (list: typeof logos) => list.map(([name, file, h, iw, ih]) => (
    <img key={file} src={media(`l-${file}.webp`)} alt={name} width={Math.round((h * iw) / ih)} height={h} loading="lazy" decoding="async" className="shrink-0" style={{ height: h, width: Math.round((h * iw) / ih) }} />
  ))
  return (
    <section id="work" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white pb-20 pt-24 md:pb-24 md:pt-32">
      <h2 className={cn(wrap, 'h2 text-center')}>brands I've <Mark className="wipe">worked</Mark> with</h2>
      <MarqueeLens rows={[row(logos.slice(0, 11)), row(logos.slice(11))]} />
    </section>
  )
}

function Note({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('window reveal rounded-2xl bg-note', className)}>
      <div aria-hidden className="flex items-center gap-1 px-4 pt-4 text-[#b98516] md:px-5"><ChevronLeft className="size-5" /><span className="text-[15px] font-semibold">Notes</span><Share className="ml-auto size-5" /><CircleEllipsis className="ml-3 size-5.5" /></div>
      <div className="px-5 pb-6 pt-3 md:px-6">
        <h3 className="w-fit border-r-[3px] border-[#d59d1c] bg-[#efd9a0] px-2 py-0.5 text-[20px] font-semibold tracking-[-.02em]">{title}</h3>
        <div className="mt-3 text-[16px] leading-relaxed md:text-[17px]">{children}</div>
      </div>
    </div>
  )
}
function Title({ children, sub, before, className }: { children: string; sub: string; before?: string; className?: string }) {
  return (
    <div className={cn('relative mx-auto w-fit text-center', className)}>
      <h2 className="text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none">{before && <span aria-hidden className="mr-2 text-[.7em]">{before}</span>}<Mark className="wipe">{children}</Mark></h2>
      <p className="relative mt-1 text-[clamp(1.500rem,2.900vw,2.200rem)] font-medium leading-tight tracking-[-.03em]">{sub}</p>
      <Cursor className="absolute -right-7 -bottom-1 max-sm:-bottom-4 max-sm:w-8" />
    </div>
  )
}

function Kiehls() {
  return (
    <section id="kiehls" data-nav="work" tabIndex={-1} className="bg-linear-to-b from-[#a0c1ed] to-white to-60%">
      <div className={cn(wrap, 'pb-20 pt-24 md:pt-28')}>
        <div className="mx-auto max-w-[1140px]">
          <h2 className="text-center text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none"><Mark className="wipe">Kiehl's</Mark></h2>
          <div className="videos relative mx-auto mt-12 grid max-w-[320px] grid-cols-2 gap-x-7 gap-y-9 px-2 sm:max-w-[800px] sm:grid-cols-4 sm:gap-x-[5%]">
            <span aria-hidden className="absolute -left-4 -top-9 z-10 -rotate-12 text-[clamp(2.800rem,4.500vw,3.800rem)] leading-none drop-shadow-lg">📷</span>
            {clips.kiehls.map((c, n) => <Phone key={c.id} clip={c} n={n} caption={false} />)}
          </div>
          <div className="mx-auto mt-14 grid max-w-[880px] items-start gap-9 md:grid-cols-[.8fr_1fr] md:gap-[6%]">
            <div>
              <h3><Sel className="px-3 text-[clamp(1.700rem,2.700vw,2.100rem)] font-medium leading-tight">UGC Creation</Sel></h3>
              <ul className="mt-6 space-y-3.5 text-[clamp(1.120rem,1.500vw,1.250rem)] font-medium leading-snug tracking-[-.02em]">
                <li className="flex gap-3"><i aria-hidden className="mt-0.5 size-6 shrink-0 rounded-full bg-[#ea4b50]" /><span><CountUp from={0} to={1} />M+ views on top performing viral content</span></li>
                <li className="flex gap-3"><i aria-hidden className="mt-0.5 size-6 shrink-0 rounded-full bg-marker ring-1 ring-[#d9c23e]" /><span><CountUp from={0} to={20} />% average engagement rate</span></li>
              </ul>
            </div>
            <Note title="Retainer Scope & Impact">
              <Row title="Volume">1-2 reels a month, cross-posted on TikTok &amp; Instagram, on a short-term retainer for 3 months.</Row>
              <Row title="Solo Execution">Solely responsible for the entire production cycle, from initial scripting to final CapCut editing.</Row>
              <Row title="Viral Engineering">Leveraging trend analysis to create high-retention hooks leading to a peak reach of 1M+ views.</Row>
              <Row title="Aesthetic Curation">Maintaining Kiehl's visual identity through professional mobile cinematography, lighting and editing.</Row>
            </Note>
          </div>
        </div>
      </div>
    </section>
  )
}

function Content() {
  return (
    <section id="content" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-20 pt-24 md:pt-28')}>
        <Title sub="across niches.">Content Creation</Title>
        <Phones list={clips.content} what="brand videos" />
        <Bubble side="right" className="mx-auto mt-12 lg:mr-[8%]">I create relatable, ready-to-post content for beauty, fashion, lifestyle and travel brands. Each video shows your product in real life, so customers can see how it looks, how it works and why they'd want it.</Bubble>
      </div>
    </section>
  )
}

function Travel() {
  return (
    <section id="travel" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-16 pt-24')}>
        <Title sub="vlogs + trends." before="✈️">travel vlogs</Title>
        <Phones list={clips.travel} what="trips" />
        <Bubble side="left" className="mt-12 lg:ml-[4%]">Traveling is one of the reasons that made me who I am today. It taught me a lot, and because of that I create Reels and vlogs to show new audiences and businesses what's possible around the world. ✈️</Bubble>
      </div>
    </section>
  )
}

function Beauty() {
  return (
    <section id="beauty" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-16 pt-24')}>
        <Title sub="ugc + events" before="✨">beauty</Title>
        <Phones list={clips.beauty} what="beauty videos" />
        <Bubble side="left" className="mt-12 lg:ml-[4%]">Beauty was how I started my career in content creation. It was something I felt confident about. Real textures, real application, real results: beauty content that helps customers buy with confidence.</Bubble>
      </div>
    </section>
  )
}

function Fashion() {
  return (
    <section id="fashion" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-24 pt-24')}>
        <Title sub="trendy">fashion</Title>
        <Phones list={clips.fashion} what="fashion videos" />
      </div>
    </section>
  )
}

// Loads the animation only when it is about to be seen; the plain text version holds its place.
function GrowthStage() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(ref.current!)
    return () => io.disconnect()
  }, [])
  const still = <div className="flex size-full flex-col justify-center p-7"><p className="w-fit font-serif text-[clamp(5rem,11vw,8rem)] italic leading-none"><Mark>3.9k</Mark></p><p className="mt-3 text-[20px] font-semibold">followers, up from 200+ in 4 months</p><p className="mt-4 text-[19px]">250k views on a single video, with 13K likes in 3 days</p></div>
  return (
    <div ref={ref} role="img" aria-label="Kage Media grew from 200+ to 3.9k followers in 4 months. One video reached 250k views, with 13K likes in 3 days." className="aspect-[800/760] overflow-hidden rounded-2xl bg-[#a9cbf2]">
      {show ? <Suspense fallback={still}><Growth /></Suspense> : still}
    </div>
  )
}

function Strategy() {
  return (
    <section id="strategy" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-linear-to-b from-white from-30% to-[#9dbfec]">
      <div className={cn(wrap, 'pb-24 pt-24 md:pt-28')}>
        <Title sub="Kage Media Japan" className="[&_h2]:text-[clamp(2.300rem,5vw,4rem)]">Social Media Strategy</Title>
        <div className="mx-auto mt-12 grid max-w-[880px] items-start gap-10 md:grid-cols-[.8fr_1fr] md:gap-[6%]">
          <img src={media('kage.webp')} alt="The Kage Media Instagram page, showing 3,902 followers" width={562} height={886} loading="lazy" decoding="async" className="reveal mx-auto w-full max-w-[320px] rounded-xl shadow-[0_26px_44px_-18px_#1f3c7080] md:sticky md:top-24" />
          <div className="space-y-6">
            <GrowthStage />
            <Note title="Retainer Scope & Impact">
              <Row open title="Result">Grew the account from 200+ to 3.9k followers in 4 months, entirely organically, with no paid ads, and garnered 250k views on a single video with 13K likes in 3 days.</Row>
              <Row title="Vision">Build Kage into the go-to brand for authentic, hands-on Japanese craft and martial arts experiences in Kansai, by letting the masters, students and the craft itself tell the story. The focus is on trust and curiosity, not selling.</Row>
              <Row title="Strategic Execution">
                <ul className="list-disc space-y-1.5 pl-6">
                  <li>Defined the brand voice: short, human and curious.</li>
                  <li>Built four content pillars: A Master's Perspective, Student's Experience, Myth Busting, and Behind the Blade.</li>
                  <li>Planned a weekly posting schedule across Instagram, TikTok, YouTube Shorts and X.</li>
                  <li>Wrote filming briefs and interview questions for each reel.</li>
                  <li>Worked with the client on feedback to keep content accurate.</li>
                  <li>Produced monthly analytics reports with month-over-month comparisons.</li>
                </ul>
              </Row>
              <Row title="Methodology">
                <ol className="list-decimal space-y-1.5 pl-6"><li>Research what the audience is curious about.</li><li>Plan a monthly calendar around recurring series.</li><li>Produce with clear briefs and interviews.</li></ol>
              </Row>
            </Note>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact({ topic, setTopic }: { topic: string; setTopic: (t: string) => void }) {
  const [copied, setCopied] = useState(false)
  const topics = [...services.map((s) => s.title), 'Something else']
  const subject = topic === 'Something else' ? 'Project enquiry' : `${topic} enquiry`
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Hi Denessa,\n\nI'd love to work with you on ")}`
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200) } catch { /* the address is shown as text beside the button */ } }
  return (
    <section id="contact" data-nav="contact" data-sky tabIndex={-1} className="relative mx-auto max-w-[1240px] px-4 pt-20 md:px-6 md:pt-28">
      <h2 className="h2 text-center">if you're <Mark className="wipe">ready</Mark></h2>
      <p className="mt-5 text-center font-serif text-[clamp(2rem,4vw,3rem)] italic leading-tight">Let's create magic together!</p>
      <div className="relative z-10 mt-10 max-w-[760px] pb-12 md:pb-24 lg:max-w-[56%]">
        <Window title="New message" className="">
          <dl className="divide-y divide-[#d8dce6] px-6 md:px-8">
            <div className="flex flex-wrap items-baseline gap-x-4 py-4"><dt className="w-20 text-soft">To</dt><dd className="select-all break-all text-[20px] font-semibold">{EMAIL}</dd></div>
            <div className="flex flex-wrap gap-x-4 gap-y-3 py-5">
              <dt className="w-20 pt-2 text-soft">About</dt>
              <dd className="flex min-w-0 flex-1 basis-60 flex-wrap gap-2.5">
                {topics.map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)} className="min-h-11 cursor-pointer rounded-full bg-[#eaf1fb] px-4.5 text-[17px] font-medium transition-colors hover:bg-select aria-pressed:bg-marker">{t}</button>)}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3 bg-[#f3f5fa] px-6 py-5 md:px-8">
            <Button asChild><a href={href}><Mail /> Write the email</a></Button>
            <Button variant="outline" onClick={copy}>{copied ? <Check /> : <Copy />} <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span></Button>
          </div>
        </Window>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {[['Instagram', '@denzzsun', 'https://www.instagram.com/denzzsun'], ['TikTok', '@denzzzsun', 'https://www.tiktok.com/@denzzzsun'], ['YouTube', 'Denessa', 'https://www.youtube.com/@denzzsun']].map(([app, handle, url]) => (
            <li key={app}><a href={url} target="_blank" rel="noreferrer" className="block rounded-2xl bg-white px-5 py-3.5 leading-snug shadow-[0_14px_30px_-16px_#1f3c7099] transition-colors hover:bg-marker"><strong className="font-semibold">{app}</strong><span className="block text-[17px]">{handle}</span></a></li>
          ))}
        </ul>
      </div>
      <div className="film mx-auto flex w-full max-w-[420px] rotate-2 gap-3 bg-[#2b2329] px-3 py-8 max-lg:mb-20 lg:absolute lg:bottom-16 lg:right-[285px] lg:w-[172px] lg:-rotate-6 lg:flex-col lg:px-7 lg:py-3">
        <Photo name="rome" alt="Denessa posing in front of the Colosseum" w={1717} h={2576} sizes="200px" className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[50%_82%] lg:w-full" />
        <Photo name="alps" alt="Denessa in a white dress in a green mountain valley" w={1717} h={2576} sizes="200px" className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[50%_85%] lg:w-full" />
        <Photo name="museum" alt="Denessa sitting by a tall sunlit window" w={1684} h={2576} sizes="200px" className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[45%_85%] lg:w-full" />
      </div>
      <img src={media('standing.webp')} alt="" width={393} height={1224} loading="lazy" className="reveal pointer-events-none absolute bottom-0 right-6 hidden h-[84%] w-auto lg:block" />
    </section>
  )
}

export default function App() {
  const [topic, setTopic] = useState('Content Creation')
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Sky />
      <Menu />
      <main>
        <Hero />
        <About />
        <Services onTopic={setTopic} />
        <Brands />
        <Kiehls />
        <Content />
        <Travel />
        <Beauty />
        <Fashion />
        <Strategy />
        <Contact topic={topic} setTopic={setTopic} />
      </main>
      {/* 99%: a fully solid strip makes Chrome drop part of the animated sky behind it */}
      <footer className="relative bg-ink/99 px-4 py-6 text-center text-[16px] text-white">Denessa Sun, Kuala Lumpur</footer>
    </>
  )
}
