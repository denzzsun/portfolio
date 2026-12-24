import { Check, Copy, Mail } from 'lucide-react'
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { FolderIcon } from './components/folder-icon'
import type { Open } from './components/finder'
import { Marquee } from './components/magicui/marquee'
import { Sky } from './components/sky'
import { Button } from './components/ui/button'
import { Dots, Mark, Window } from './components/window'
import { EMAIL, folders, logos, nav, proof, services, skills, tools } from './lib/content'
import logoSizes from './lib/logo-sizes.json'
import { cn, media } from './lib/utils'

const loadFinder = () => import('./components/finder')
const Finder = lazy(loadFinder)
const Growth = lazy(() => import('./components/growth'))
const i = (n: number) => ({ '--i': n }) as CSSProperties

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
    <header className="fixed inset-x-0 bottom-0 z-40 px-2 pb-[max(.5rem,env(safe-area-inset-bottom))] md:bottom-auto md:top-0 md:px-6 md:pt-4">
      <nav aria-label="Main" className="mx-auto flex max-w-[1240px] items-center rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-10px_#1f3c7066] ring-1 ring-[#1f3c701f] md:pl-5">
        <Jump to="home" className="mr-auto hidden min-h-11 items-center text-[18px] font-semibold tracking-tight md:flex">Denessa Sun</Jump>
        {nav.map((n) => (
          <Jump key={n.id} to={n.id} aria-current={current === n.id ? 'true' : undefined}
            className="flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-xl px-1 text-[15px] font-medium transition-colors hover:bg-select aria-[current]:bg-marker md:flex-none md:px-5 md:text-[17px]">
            <span className="md:hidden">{n.short ?? n.label}</span><span className="hidden md:inline">{n.label}</span>
          </Jump>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  const files = [['cafe', 'social media.jpg', 'brands'], ['beauty', 'beauty.jpg', 'beauty'], ['sea', 'travel.jpg', 'travel']] as const
  return (
    <section id="home" data-nav="home" data-sky tabIndex={-1} className="mx-auto max-w-[1240px] px-4 pb-14 pt-8 md:px-6 md:pb-16 md:pt-28">
      <div className="grid items-center gap-8 md:grid-cols-[1.12fr_.88fr] md:gap-10">
        <div>
          <h1 aria-label="Denessa Sun" className="relative w-fit text-[clamp(5.4rem,30vw,10rem)] leading-[.8] md:text-[clamp(7rem,14.500vw,12.500rem)]">
            <span aria-hidden className="mark boot-mark block font-serif leading-[.95]">{[...'denessa'].map((c, n) => <span key={n} className="boot-letter" style={i(n)}>{c}</span>)}</span>
            <span aria-hidden className="block pr-1 text-right text-[.72em] leading-[.72] tracking-[-.06em]">{[...'sun'].map((c, n) => <span key={n} className="boot-letter" style={i(n + 8)}>{c}</span>)}<span className="boot-caret ml-1 inline-block h-[.7em] w-[.05em] bg-bubble" /></span>
          </h1>
          <p className="mt-9 max-w-[24ch] text-[clamp(1.55rem,2.700vw,2.150rem)] font-medium leading-[1.2] tracking-[-.02em] md:mt-12">Your social media strategist and content creator.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild><Jump to="contact"><Mail /> Email me about a project</Jump></Button>
            <Button asChild variant="outline"><Jump to="work">See my work</Jump></Button>
          </div>
        </div>
        <div className="relative md:pl-10">
          <Window title="denessa.png" className="boot-window">
            <img src={media('hero.webp')} alt="Denessa in a cosy rustic café, holding a burgundy woven bag" width={1033} height={1599} fetchPriority="high" className="aspect-[4/4.300] w-full object-cover object-[50%_46%]" />
          </Window>
          <ul className="mt-5 flex justify-between gap-3 md:absolute md:-left-10 md:bottom-7 md:mt-0 md:flex-col md:gap-3">
            {files.map(([img, name, folder], n) => (
              <li key={img} className="boot-pop flex-1" style={i(n)}>
                <button type="button" onPointerEnter={loadFinder} onClick={() => dispatchEvent(new CustomEvent('open-folder', { detail: { folder } }))} className="group block w-full cursor-pointer text-center md:w-[104px]">
                  <span className="block rounded-lg bg-white p-1.5 shadow-[0_10px_22px_-8px_#1f3c7080] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"><img src={media(`${img}.webp`)} alt="" width={200} height={200} className="aspect-square w-full rounded object-cover" /></span>
                  <span className="mt-1.5 inline-block whitespace-nowrap rounded bg-white px-1.5 text-[14px] font-medium leading-[1.500]">{name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul aria-label="Results" className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {proof.map((p, n) => (
          <li key={p.app} className="boot-note" style={i(n)}>
            <Jump to={p.to} className="block h-full rounded-2xl bg-white px-5 py-4 shadow-[0_14px_30px_-16px_#1f3c7099] ring-1 ring-[#1f3c7014] transition-colors hover:bg-marker">
              <strong className="block text-[22px] font-semibold leading-tight tracking-[-.02em]">{p.title}</strong>
              <span className="mt-1 block text-[17px] leading-snug">{p.text}</span>
            </Jump>
          </li>
        ))}
      </ul>
    </section>
  )
}

function About() {
  return (
    <section id="about" data-nav="about" tabIndex={-1} className="bg-white">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-4 py-20 md:grid-cols-2 md:gap-16 md:px-6 md:py-28">
        <div className="relative order-2 pt-[calc(var(--w)*.57)] [--w:min(74vw,350px)] md:order-1 md:[--w:min(36vw,390px)]">
          <div className="absolute left-0 top-[calc(var(--w)*.57-34px)] h-20 w-[34%] rounded-t-[22px] bg-[#3f8fcd]" />
          {/* 73% down the photo is where she sits, so that line rests on the folder's edge */}
          <img src={media('sitting.webp')} alt="Denessa in sunglasses, sitting on the folder" width={533} height={800} loading="lazy" className="pointer-events-none absolute right-0 top-[calc(var(--w)*-.515)] z-10 h-auto w-(--w) max-w-none" />
          <div className="relative rounded-[26px] rounded-tl-none bg-folder p-6 md:p-9">
            <div className="h-[calc(var(--w)*.43)]" />
            <div className="grid gap-x-8 gap-y-7 sm:grid-cols-[1fr_1.350fr]">
              {[['Tools', tools], ['Skills', skills]].map(([t, list]) => (
                <div key={t as string}>
                  <h3 className="text-[24px] font-semibold tracking-[-.02em]">{t}</h3>
                  <ul className="mt-2.5 space-y-1 text-[18px] leading-snug">{(list as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2">
          <h2 className="h2">what you need to <Mark>know</Mark></h2>
          <div className="mt-8 max-w-[34em] space-y-5 text-[20px] leading-relaxed">
            <p>Hi, I'm Denessa! I'm a KL-based travel, lifestyle, beauty and fashion creator with a background in social media and creative strategy.</p>
            <p>I make content that looks beautiful and gives people a reason to stop scrolling.</p>
            <p>I have <strong className="bg-select px-1 font-semibold">6 years of experience</strong> in content creation, social media management, strategy and influencer marketing.</p>
          </div>
          <p className="mt-8 text-[clamp(1.9rem,3.200vw,2.600rem)] leading-tight"><Mark>Let's create something you'll love!</Mark></p>
        </div>
      </div>
    </section>
  )
}

function Services({ onTopic }: { onTopic: (t: string) => void }) {
  return (
    <section id="services" data-nav="services" tabIndex={-1} className="bg-linear-to-b from-white to-[#a9caf3]">
      <div className="mx-auto max-w-[1240px] px-4 pb-24 pt-10 md:px-6 md:pb-32">
        <h2 className="h2"><Mark>services</Mark> I provide</h2>
        <Window title="services" className="mt-10">
          <div className="grid divide-y divide-[#d8dce6] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {services.map((s) => (
              <div key={s.title} className="flex flex-col p-6 md:p-8">
                <span aria-hidden className="text-[44px] leading-none">{s.icon}</span>
                <h3 className="mt-4 text-[27px] font-semibold tracking-[-.025em]">{s.title}</h3>
                <ul className="mb-8 mt-4 list-disc space-y-2 pl-5 leading-snug marker:text-bubble">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Button asChild variant="select"><Jump to={s.to} onGo={() => s.to === 'contact' && onTopic(s.title)}>Select<span className="sr-only"> {s.title}</span></Jump></Button>
                  <span className="text-[16px] text-soft">{s.hint}</span>
                </div>
              </div>
            ))}
          </div>
        </Window>
      </div>
    </section>
  )
}

function Brands() {
  const row = (list: typeof logos) => list.map(([name, file, h]) => {
    const [w, ih] = (logoSizes as unknown as Record<string, [number, number]>)[file]
    return <img key={file} src={media(`l-${file}.webp`)} alt={name} width={Math.round((h * w) / ih)} height={h} loading="lazy" decoding="async" className="shrink-0" style={{ height: h, width: Math.round((h * w) / ih) }} />
  })
  return (
    <section id="brands" data-nav="services" tabIndex={-1} className="bg-white py-20 md:py-24">
      <h2 className="h2 mx-auto max-w-[1240px] px-4 md:px-6">brands I've <Mark>worked</Mark> with</h2>
      <div className="mt-12 space-y-10"><Marquee>{row(logos.slice(0, 11))}</Marquee><Marquee reverse>{row(logos.slice(11))}</Marquee></div>
    </section>
  )
}

function Work({ open }: { open: (o: Open) => void }) {
  return (
    <section id="work" data-nav="work" data-sky tabIndex={-1} className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
      <h2 className="h2">my <Mark>work</Mark></h2>
      <p className="mt-5 text-[20px]">Open a folder to watch the videos inside.</p>
      <ul className="mt-20 grid grid-cols-2 gap-x-5 gap-y-16 md:mt-28 md:gap-x-8 lg:grid-cols-4">
        {folders.slice(0, 4).map((f) => (
          <li key={f.id}>
            <button type="button" onPointerEnter={loadFinder} onFocus={loadFinder} onClick={() => open({ folder: f.id })} className="folder block w-full cursor-pointer text-left">
              <span className="relative block aspect-[1/.78]">
                <span className="absolute inset-x-0 bottom-0 top-[8%]"><span className="absolute left-0 top-0 h-1/4 w-[42%] rounded-t-[14px] bg-[#3f8fcd]" /><span className="absolute inset-x-0 bottom-0 top-[9%] rounded-[14px] rounded-tl-none bg-[#3f8fcd]" /></span>
                {[0, 2, 1].map((n) => {
                  const c = f.clips[f.id === 'travel' ? [1, 4, 3][n] : n]
                  return <span key={n} className={`peek p${n} absolute left-[31%] top-[-16%] w-[38%]`}><img src={media(`v-${c.id}.webp`)} alt="" width={540} height={720} loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-lg border-[3px] border-white object-cover object-[50%_35%]" /></span>
                })}
                <span className="front absolute inset-x-0 bottom-0 top-[36%] rounded-[14px] flex flex-col justify-end rounded-[14px] bg-folder p-3.5 shadow-[0_18px_30px_-14px_#1f3c7099] md:p-5">
                  <span className="text-[clamp(1.200rem,2.300vw,1.750rem)] font-semibold leading-tight tracking-[-.025em]">{f.label}</span>
                  <span className="text-[16px] md:text-[17px]">{f.clips.length} videos</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <ul aria-label="Photos" className="mt-16 grid grid-cols-2 items-start gap-4 md:mt-24 md:grid-cols-[1.250fr_1fr_1fr] md:gap-8">
        {[['rome', 'rome.jpg', 'Denessa posing in front of the Colosseum'], ['alps', 'fairytale.jpg', 'Denessa in a white dress in a green mountain valley'], ['museum', 'museum.jpg', 'Denessa sitting by a tall sunlit window']].map(([img, name, alt], n) => (
          <li key={img} className={cn(n === 0 && 'col-span-2 md:col-span-1', n === 1 && 'md:mt-14')}>
            <Window title={name}><img src={media(`${img}.webp`)} alt={alt} width={800} height={1000} loading="lazy" decoding="async" className={cn('w-full object-cover', n === 0 ? 'aspect-square object-[50%_85%] md:aspect-[4/5]' : 'aspect-[4/5] object-[50%_80%]')} /></Window>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Note({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="window overflow-hidden rounded-xl bg-note">
      <div className="flex h-11 items-center gap-3 bg-[#ebe8dc] px-4"><Dots /><span className="text-[15px] font-semibold">Notes</span></div>
      <div className="p-6 md:p-9"><h3 className="w-fit bg-[#f3dc9b] px-2 py-1 text-[25px] font-semibold tracking-[-.02em]">{title}</h3><div className="mt-6 space-y-6">{children}</div></div>
    </div>
  )
}
const Item = ({ t, children }: { t: string; children: ReactNode }) => <div><h4 className="text-[19px] font-semibold">{t}</h4><div className="mt-1 leading-relaxed">{children}</div></div>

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

function Kage() {
  return (
    <section id="kage" data-nav="work" tabIndex={-1} className="bg-white">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
        <h2 className="h2"><Mark>Kage Media</Mark> Japan</h2>
        <p className="mt-5 text-[22px]">Social media strategy</p>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[.85fr_1.150fr] lg:gap-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:sticky lg:top-24 lg:grid-cols-1">
            <GrowthStage />
            <img src={media('kage.webp')} alt="The Kage Media Instagram page, showing 3,902 followers" width={736} height={1599} loading="lazy" decoding="async" className="aspect-[800/760] w-full rounded-2xl object-cover object-[50%_90%]" />
          </div>
          <Note title="Retainer scope and impact">
            <Item t="Vision"><p>Build Kage into the go-to brand for authentic, hands-on Japanese craft and martial arts experiences in Kansai, by letting the masters, students and the craft itself tell the story. The focus is on trust and curiosity, not selling.</p></Item>
            <Item t="Result"><p>Grew the account from 200+ to 3.9k followers in 4 months, entirely organically with no paid ads, and reached 250k views on a single video with 13K likes in 3 days.</p></Item>
            <Item t="What I did">
              <ul className="list-disc space-y-1.5 pl-5">
                <li>Defined the brand voice: short, human and curious.</li>
                <li>Built four content pillars: A Master's Perspective, Student's Experience, Myth Busting, and Behind the Blade.</li>
                <li>Planned a weekly posting schedule across Instagram, TikTok, YouTube Shorts and X.</li>
                <li>Wrote filming briefs and interview questions for each reel.</li>
                <li>Worked with the client on feedback to keep content accurate.</li>
                <li>Produced monthly analytics reports with month-over-month comparisons.</li>
              </ul>
            </Item>
            <Item t="How I work">
              <ol className="list-decimal space-y-1.5 pl-5"><li>Research what the audience is curious about.</li><li>Plan a monthly calendar around recurring series.</li><li>Produce with clear briefs and interviews.</li></ol>
            </Item>
          </Note>
        </div>
      </div>
    </section>
  )
}

function Kiehls({ open }: { open: (o: Open) => void }) {
  const clips = folders[4].clips
  return (
    <section id="kiehls" data-nav="work" tabIndex={-1} className="bg-linear-to-b from-[#a9caf3] to-white">
      <div className="mx-auto max-w-[1240px] px-4 py-20 md:px-6 md:py-28">
        <h2 className="h2"><Mark>Kiehl's</Mark></h2>
        <p className="mt-5 text-[22px]">UGC creation</p>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.150fr_.85fr] lg:gap-12">
          <div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2">
              {clips.map((c, n) => (
                <li key={c.id}>
                  <button type="button" onPointerEnter={loadFinder} aria-label={`Watch Kiehl's video ${n + 1}`} onClick={() => open({ folder: 'kiehls', clip: c.id })} className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl">
                    <img src={media(`v-${c.id}.webp`)} alt="" width={540} height={675} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.04]" />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white px-4 py-1.5 text-[16px] font-semibold transition-colors group-hover:bg-marker">Watch</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-8">
            <dl className="grid grid-cols-2 gap-6">
              <div className="flex flex-col-reverse justify-end"><dt className="mt-2 leading-snug">views on top performing viral content</dt><dd className="font-serif text-[64px] italic leading-none">1M+</dd></div>
              <div className="flex flex-col-reverse justify-end"><dt className="mt-2 leading-snug">average engagement rate</dt><dd className="font-serif text-[64px] italic leading-none">20%</dd></div>
            </dl>
            <Note title="Retainer scope and impact">
              <Item t="Volume"><p>1 to 2 reels a month, cross-posted on TikTok and Instagram, on a 3-month retainer.</p></Item>
              <Item t="Solo execution"><p>Solely responsible for the entire production cycle, from initial scripting to final CapCut editing.</p></Item>
              <Item t="Viral engineering"><p>Used trend analysis to create high-retention hooks, leading to a peak reach of 1M+ views.</p></Item>
              <Item t="Aesthetic curation"><p>Maintained Kiehl's visual identity through professional mobile cinematography, lighting and editing.</p></Item>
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
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-6 hidden h-[94%] w-[330px] overflow-hidden lg:block">
        <img src={media('standing.webp')} alt="" width={1033} height={1599} loading="lazy" className="absolute bottom-0 left-1/2 h-[130%] w-auto max-w-none -translate-x-[51%]" />
      </div>
    </section>
  )
}

export default function App() {
  const [topic, setTopic] = useState('Content creation')
  const [open, setOpen] = useState<Open | null>(null)
  const [used, setUsed] = useState(false)
  const show = (o: Open | null) => { if (o) setUsed(true); setOpen(o) }
  useEffect(() => {
    const on = (e: Event) => { setUsed(true); setOpen((e as CustomEvent<Open>).detail) }
    addEventListener('open-folder', on)
    return () => removeEventListener('open-folder', on)
  }, [])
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
        <Work open={show} />
        <Kage />
        <Kiehls open={show} />
        <Contact topic={topic} setTopic={setTopic} />
      </main>
      <footer className="bg-ink px-4 pb-24 pt-6 text-center text-[16px] text-white md:pb-6">Denessa Sun, Kuala Lumpur</footer>
      {used && <Suspense><Finder open={open} onChange={show} /></Suspense>}
    </>
  )
}
