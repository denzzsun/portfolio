import { Check, ChevronLeft, CircleEllipsis, Copy, Mail, Share } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Phone } from './components/phone'
import { Sky } from './components/sky'
import { Button } from './components/ui/button'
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
  const files = [
    ['cafe', 'social media.jpg', 'strategy', 1909, 2576, 'left-[2%] top-0 w-[44%]', 'object-[60%_78%]'],
    ['beauty', 'beauty.jpg', 'beauty', 1932, 2576, 'left-[56%] top-[27%] w-[40%]', 'object-[50%_35%]'],
    ['travel', 'travel.jpg', 'travel', 1717, 2576, 'left-[12%] top-[56%] w-[45%]', 'object-[70%_60%]'],
  ] as const
  const Proof = ({ from }: { from: number }) => (
    <ul className="grid content-center gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7">
      {proof.slice(from, from + 2).map((p, n) => (
        <li key={p.title} className={cn('reveal', n === from / 2 && 'lg:translate-x-3')} style={order(n * 2)}>
          <Jump to={p.to} className="pop block rounded-2xl bg-white px-6 py-5 shadow-[0_14px_30px_-16px_#1f3c7099] hover:bg-marker">
            <strong className="block text-[24px] font-semibold leading-tight tracking-[-.02em]">{p.title}</strong>
            <span className="mt-1 block text-[17px] leading-snug">{p.text}</span>
          </Jump>
        </li>
      ))}
    </ul>
  )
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
        <div className="boot-window relative">
          <Window title="denessa.png" dots={false}>
            <Photo eager name="hero" alt="Denessa in a cosy rustic café, holding a burgundy woven bag" w={1665} h={2576} sizes="(min-width: 1240px) 520px, (min-width: 640px) 43vw, 92vw" className="aspect-[412/457] w-full object-cover object-[50%_62%]" />
          </Window>
          <Cursor className="absolute -bottom-6 right-1 w-11" />
        </div>
      </div>
      <div className="mt-16 grid items-center gap-10 lg:mt-10 lg:grid-cols-[1fr_1.500fr_1fr]">
        <Proof from={0} />
        <ul className="relative mx-auto aspect-[1/1.500] w-full max-w-[470px]">
          {files.map(([img, name, to, w, h, spot, crop], n) => (
            <li key={img} className={cn('reveal absolute', spot)} style={order(n)}>
              <Jump to={to} className="pop block text-center">
                <span className="block bg-[#dcdcde] p-[7%] shadow-[0_18px_30px_-14px_#1f3c7080]"><Photo name={img} alt="" w={w} h={h} sizes="220px" className={cn('aspect-[3/4] w-full object-cover', crop)} /></span>
                <span className="mt-2 block text-[18px] font-medium">{name}</span>
              </Jump>
            </li>
          ))}
        </ul>
        <Proof from={2} />
      </div>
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
      <div className={cn(wrap, 'grid items-start gap-16 pb-20 pt-24 md:grid-cols-[1.050fr_1fr] md:gap-[7%] md:pb-28 md:pt-36')}>
        <div className="@container relative order-2 md:order-1">
          <div className="relative pt-[26cqw]">
            <svg aria-hidden viewBox="0 0 522 130" className="absolute inset-x-0 top-[18.500cqw] w-full"><defs><linearGradient id="back" x2="0" y2="1"><stop stopColor="#5fabe0" /><stop offset="1" stopColor="#3f8bcb" /></linearGradient></defs><path d="M0 130V36A36 36 0 0 1 36 0H146C178 0 190 39 226 39H488A34 34 0 0 1 522 73V130Z" fill="url(#back)" /></svg>
            <div className="relative mt-[7cqw] grid grid-cols-[.72fr_1fr] rounded-[clamp(28px,8cqw,46px)] bg-linear-to-b from-[#78c6f1] to-[#5cabdd] px-[6cqw] pb-[7cqw] pt-[8cqw]">
              <ul className="pixel self-center space-y-[3.600cqw] pr-2 text-[clamp(19px,4.700cqw,27px)] uppercase leading-tight">{tools.map((t) => <li key={t}>{t}</li>)}</ul>
              <ul className="pixel space-y-[3cqw] border-l-[3px] border-dashed border-[#ea4b50] pl-[4cqw] text-[clamp(19px,4.700cqw,27px)] uppercase leading-tight">{skills.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <img src={media('sitting.webp')} alt="Denessa in sunglasses, sitting on the edge of the folder" width={916} height={1082} loading="lazy" className="pointer-events-none absolute -right-[3cqw] -top-[3.500cqw] w-[46cqw] md:-right-[13cqw]" />
            <Cursor className="absolute right-[4cqw] top-[49cqw]" />
          </div>
          <p className="mt-7 text-center"><Sel className="px-3 text-[clamp(1.900rem,3.300vw,2.600rem)] font-medium leading-tight tracking-[-.03em]">tools &amp; skills</Sel></p>
        </div>
        <div className="order-1 md:order-2 md:pt-6">
          <h2 className="text-[clamp(2.300rem,3.900vw,3.200rem)]">what you need to <Mark className="text-[1.120em]">know</Mark></h2>
          <div className="mt-6 max-w-[34em] space-y-6 text-[clamp(1.150rem,1.700vw,1.350rem)] leading-[1.450] tracking-[-.01em]">
            <p>Hi, I'm Denessa! I'm a KL-based travel, lifestyle, beauty and fashion creator with a background in social media/creative strategy.</p>
            <p>I make content that looks beautiful and gives people a reason to stop scrolling.</p>
          </div>
          <p className="mt-7 text-[clamp(1.900rem,3.400vw,2.700rem)] leading-tight"><Mark>Let's create something you'll love!</Mark></p>
          <ul className="pixel mt-8 space-y-6 text-[24px] leading-[1.400]">
            {facts.map(([color, text]) => <li key={color} className="flex items-start gap-3"><i aria-hidden className="mt-0.5 size-7 shrink-0 rounded-full" style={{ background: color }} /><span>{text}</span></li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Services({ onTopic }: { onTopic: (t: string) => void }) {
  return (
    <section id="services" data-nav="services" tabIndex={-1} className="overflow-x-clip bg-linear-to-b from-white from-40% to-[#9dbfec]">
      <div className={cn(wrap, 'pt-24 md:pt-28')}>
        <h2 className="h2 md:pl-[20%]"><Mark>services</Mark> i provide.</h2>
        <div className="relative mt-10 grid gap-x-6 gap-y-10 md:mt-12 lg:grid-cols-[1fr_190px]">
          <ul className="grid gap-7 md:grid-cols-3 lg:gap-9">
            {services.map((s, n) => (
              <li key={s.title} className="reveal" style={order(n)}>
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
          <div className="flex items-end gap-3 pb-9 lg:col-start-1 lg:pb-12">
            <div className="reveal flex-1 rounded-[24px] bg-[#7f97b8]/75 px-[3%] py-3.5 shadow-[0_16px_30px_-14px_#1f3c7066]"><img src={media('dock.webp')} alt="" width={1211} height={106} loading="lazy" className="w-full" /></div>
            <span className="w-[26%] md:w-[14%] lg:hidden" />
          </div>
          <img src={media('mirror.webp')} alt="Denessa taking a mirror photo behind her laptop" width={539} height={809} loading="lazy" className="pointer-events-none absolute bottom-0 right-0 w-[25%] md:w-[13%] lg:-right-3 lg:w-[232px]" />
          <Cursor className="absolute bottom-[118px] right-[196px] hidden lg:block" />
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section id="work" data-nav="work" data-sky tabIndex={-1} className={cn(wrap, 'pb-24 pt-24 md:pt-32')}>
      <div className="mx-auto max-w-[860px]">
        <h2 className="h2 leading-[.98]">brands i've<br /><Mark>worked</Mark> with</h2>
        <ul className="relative mt-12 aspect-[470/384]">
          {logos.map(([name, file, x, y, w, iw, ih], n) => (
            <li key={file} className="stick absolute" style={{ left: `${x / 4.7}%`, top: `${y / 3.84}%`, width: `${w / 4.7}%`, '--n': y / 384 + (n % 3) * 0.08 } as CSSProperties}>
              <img src={media(`l-${file}.webp`)} alt={name} width={iw} height={ih} loading="lazy" decoding="async" className="pop h-auto w-full" />
            </li>
          ))}
        </ul>
        <div className="mt-20 flex items-end gap-5 sm:gap-8">
          <div className="reveal min-w-0 flex-1">
            <Window title="denessa.png" dots={false}><Photo name="alps" alt="Denessa in a white dress in a green mountain valley, with the words: felt like a fairytale" w={1717} h={2576} sizes="(min-width: 900px) 680px, 72vw" className="aspect-[375/415] w-full object-cover object-[50%_70%]" /></Window>
          </div>
          <ul className="w-[20%] max-w-[130px] space-y-7 self-start">
            {[['slay', 'beauty'], ['serve', 'fashion']].map(([label, to], n) => (
              <li key={label} className="reveal" style={order(n * 2 + 1)}>
                <Jump to={to} className="pop block text-center text-[19px] font-semibold">
                  <svg viewBox="0 0 90 72" aria-hidden className="w-full drop-shadow-md"><path d="M5 12a8 8 0 0 1 8-8h20c5 0 6 6 11 6h32a8 8 0 0 1 8 8v12H5z" fill="#6f9fd8" /><path d="M2 24a6 6 0 0 1 6-6h74a6 6 0 0 1 6 6v38a8 8 0 0 1-8 8H10a8 8 0 0 1-8-8z" fill="#9cc4f2" /></svg>
                  {label}<span className="sr-only">, go to {to}</span>
                </Jump>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Note({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn('window reveal rounded-2xl bg-note', className)}>
      <div aria-hidden className="flex items-center gap-1 px-5 pt-5 text-[#b98516] md:px-7"><ChevronLeft className="size-6" /><span className="text-[17px] font-semibold">Notes</span><Share className="ml-auto size-6" /><CircleEllipsis className="ml-3 size-7" /></div>
      <div className="px-6 pb-8 pt-4 md:px-9">
        <h3 className="w-fit border-r-[3px] border-[#d59d1c] bg-[#efd9a0] px-2.5 py-1 text-[24px] font-semibold tracking-[-.02em]">{title}</h3>
        <div className="mt-5 space-y-5 text-[18px] leading-relaxed">{children}</div>
      </div>
    </div>
  )
}
const Term = ({ t, children }: { t: string; children: ReactNode }) => <p><strong className="font-bold italic">{t}:</strong> {children}</p>
const Trio = ({ list, className }: { list: typeof clips.travel; className?: string }) => <div className={cn('mx-auto grid max-w-[900px] grid-cols-2 gap-x-7 gap-y-10 px-2 sm:grid-cols-3 sm:gap-x-[6%]', className)}>{list.map((c, n) => <Phone key={c.id} clip={c} n={n} />)}</div>
function Title({ children, sub, before, className }: { children: string; sub: string; before?: string; className?: string }) {
  return (
    <div className={cn('relative w-fit', className)}>
      <h2 className="text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none">{before && <span aria-hidden className="mr-2 text-[.7em]">{before}</span>}<Mark>{children}</Mark></h2>
      <p className="relative mt-1 text-[clamp(1.500rem,2.900vw,2.200rem)] font-medium leading-tight tracking-[-.03em]">{sub}</p>
      <Cursor className="absolute -right-7 -bottom-1 max-sm:-bottom-4 max-sm:w-8" />
    </div>
  )
}

function Kiehls() {
  return (
    <section id="kiehls" data-nav="work" tabIndex={-1} className="bg-linear-to-b from-[#a0c1ed] to-white to-60%">
      <div className={cn(wrap, 'pb-20 pt-24 md:pt-28')}>
        <div className="mx-auto max-w-[900px]">
          <h2 className="text-[clamp(3.200rem,8.500vw,6.600rem)] leading-none"><Mark>Kiehl's</Mark></h2>
          <div className="relative mt-12 grid grid-cols-3 gap-[5%] px-2">
            <span aria-hidden className="absolute -left-5 -top-11 z-10 -rotate-12 text-[clamp(3.200rem,7vw,5.200rem)] leading-none drop-shadow-lg">📷</span>
            {clips.kiehls.slice(0, 3).map((c, n) => <Phone key={c.id} clip={c} n={n} caption={false} />)}
          </div>
          <ul className="mt-12 space-y-5 text-[clamp(1.300rem,2.500vw,1.800rem)] font-medium leading-snug tracking-[-.02em]">
            <li className="flex gap-4"><i aria-hidden className="mt-0.5 size-8 shrink-0 rounded-full bg-[#ea4b50]" />1M+ views on top performing viral content.</li>
            <li className="flex gap-4"><i aria-hidden className="mt-0.5 size-8 shrink-0 rounded-full bg-marker ring-1 ring-[#d9c23e]" />20% average engagement rate</li>
          </ul>
          <div className="mt-16 grid items-start gap-10 sm:grid-cols-[.6fr_1fr] sm:gap-[6%]">
            <Phone clip={clips.kiehls[3]} caption={false} className="max-sm:mx-auto max-sm:w-[62%] sm:pl-2" />
            <div>
              <h3><Sel className="px-3 text-[clamp(2rem,4vw,3rem)] font-medium leading-tight">UGC Creation</Sel></h3>
              <Note title="Retainer Scope & Impact" className="mt-7">
                <Term t="Volume">1-2 reels a month, cross-posted on TikTok &amp; Instagram, on a short-term retainer for 3 months.</Term>
                <Term t="Solo Execution">Solely responsible for the entire production cycle, from initial scripting to final CapCut editing.</Term>
                <Term t="Viral Engineering">Leveraging trend analysis to create high-retention hooks leading to a peak reach of 1M+ views.</Term>
                <Term t="Aesthetic Curation">Maintaining Kiehl's visual identity through professional mobile cinematography, lighting and editing.</Term>
              </Note>
            </div>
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
        <Title sub="across niches." className="mx-auto [&>p]:text-right">Content Creation</Title>
        <Trio list={clips.content} className="mt-14" />
        <Bubble side="right" className="mx-auto mt-16 lg:mr-[8%]">I create relatable, ready-to-post content for beauty, fashion, lifestyle and travel brands. Each video shows your product in real life, so customers can see how it looks, how it works and why they'd want it.</Bubble>
      </div>
    </section>
  )
}

function Travel() {
  return (
    <section id="travel" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-16 pt-24')}>
        <Title sub="vlogs + trends." before="✈️" className="mx-auto lg:mr-[10%]">travel vlogs</Title>
        <Trio list={clips.travel} className="mt-14" />
        <div className="mt-16 grid items-center gap-12 md:grid-cols-[1.200fr_1fr]">
          <Bubble side="left">Traveling is one of the reasons that made me who I am today. It taught me a lot, and because of that I create Reels and vlogs to show new audiences and businesses what's possible around the world. ✈️</Bubble>
          <div className="film reveal mx-auto flex w-full max-w-[470px] rotate-3 gap-3 bg-[#2b2329] px-3 py-8">
            <Photo name="rome" alt="Denessa posing in front of the Colosseum" w={1717} h={2576} sizes="225px" className="aspect-[4/5] w-1/2 object-cover object-[50%_82%]" />
            <Photo name="museum" alt="Denessa sitting by a tall sunlit window" w={1684} h={2576} sizes="225px" className="aspect-[4/5] w-1/2 object-cover object-[45%_85%]" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Beauty() {
  return (
    <section id="beauty" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-16 pt-24')}>
        <Title sub="ugc + events" before="✨" className="mx-auto">beauty</Title>
        <Trio list={clips.beauty} className="mt-14" />
        <Bubble side="left" className="mt-16 lg:ml-[4%]">Beauty was how I started my career in content creation. It was something I felt confident about. Real textures, real application, real results: beauty content that helps customers buy with confidence.</Bubble>
      </div>
    </section>
  )
}

function Fashion() {
  return (
    <section id="fashion" data-nav="work" tabIndex={-1} className="overflow-x-clip bg-white">
      <div className={cn(wrap, 'pb-24 pt-24')}>
        <Title sub="trendy" className="mx-auto">fashion</Title>
        <div className="mx-auto mt-14 grid max-w-[1060px] grid-cols-2 gap-x-7 gap-y-10 px-2 md:grid-cols-4 md:gap-x-[4%]">{clips.fashion.map((c, n) => <Phone key={c.id} clip={c} n={n} className={n % 2 ? 'md:mt-16' : ''} />)}</div>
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
        <Title sub="Kage Media Japan" className="mx-auto [&_h2]:text-[clamp(2.600rem,7.600vw,6rem)]">Social Media Strategy</Title>
        <div className="mx-auto mt-14 grid max-w-[980px] items-center gap-8 md:grid-cols-[.8fr_1fr] md:gap-12">
          <img src={media('kage.webp')} alt="The Kage Media Instagram page, showing 3,902 followers" width={562} height={886} loading="lazy" decoding="async" className="reveal mx-auto w-full max-w-[400px] rounded-xl shadow-[0_26px_44px_-18px_#1f3c7080]" />
          <GrowthStage />
        </div>
        <Note title="Retainer Scope & Impact" className="mx-auto mt-14 max-w-[980px]">
          <p><strong>Vision:</strong> Build Kage into the go-to brand for authentic, hands-on Japanese craft and martial arts experiences in Kansai, by letting the masters, students and the craft itself tell the story. The focus is on trust and curiosity, not selling.</p>
          <p><strong>Result:</strong> Grew the account from 200+ to 3.9k followers in 4 months, entirely organically, with no paid ads, and garnered 250k views on a single video with 13K likes in 3 days.</p>
          <div>
            <strong>Strategic Execution:</strong>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Defined the brand voice: short, human and curious.</li>
              <li>Built four content pillars: A Master's Perspective, Student's Experience, Myth Busting, and Behind the Blade.</li>
              <li>Planned a weekly posting schedule across Instagram, TikTok, YouTube Shorts and X.</li>
              <li>Wrote filming briefs and interview questions for each reel.</li>
              <li>Worked with the client on feedback to keep content accurate.</li>
              <li>Produced monthly analytics reports with month-over-month comparisons.</li>
            </ul>
          </div>
          <div>
            <strong>Methodology:</strong>
            <ol className="mt-2 list-decimal space-y-1.5 pl-6"><li>Research what the audience is curious about.</li><li>Plan a monthly calendar around recurring series.</li><li>Produce with clear briefs and interviews.</li></ol>
          </div>
        </Note>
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
      <h2 className="h2">if you're <Mark>ready</Mark></h2>
      <p className="mt-5 font-serif text-[clamp(2rem,4vw,3rem)] italic leading-tight">Let's create magic together!</p>
      <div className="relative z-10 mt-10 max-w-[760px] pb-16 md:pb-24 lg:max-w-[730px]">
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
      <img src={media('standing.webp')} alt="" width={393} height={1224} loading="lazy" className="reveal pointer-events-none absolute bottom-0 right-6 hidden h-[84%] w-auto lg:right-16 lg:block" />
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
