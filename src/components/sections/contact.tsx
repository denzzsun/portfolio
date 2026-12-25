import { Check, Copy, Mail } from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { Button } from '@/components/ui/button'
import { Mark } from '@/components/window'
import { EMAIL, services } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

const socials = [
  ['Instagram', '@denzzsun', 'https://www.instagram.com/denzzsun', 'instagram'],
  ['TikTok', '@denzzzsun', 'https://www.tiktok.com/@denzzzsun', 'tiktok'],
  ['YouTube', 'Denessa', 'https://www.youtube.com/@denzzsun', 'youtube'],
] as const

function SocialIcon({ name }: { name: (typeof socials)[number][3] }) {
  if (name === 'instagram') {
    return (
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'tiktok') {
    return (
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
      </svg>
    )
  }
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.376-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

export function Contact({
  topic,
  setTopic,
}: {
  topic: string
  setTopic: (topic: string) => void
}) {
  const [copied, setCopied] = useState(false)
  const topics = [...services.map((service) => service.title), 'Something else']
  const subject = topic === 'Something else' ? 'Project enquiry' : `${topic} enquiry`
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "Hi Denessa,\n\nI'd love to work with you on ",
  )}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // The address stays visible beside the button.
    }
  }

  return (
    <section id="contact" data-nav="contact" tabIndex={-1} className="relative">
      <div className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-[6%]">
          <div className="reveal text-[color:var(--sky-ink,var(--color-ink))] [&_.mark]:text-ink">
            <p className="kicker opacity-70">contact</p>
            <h2 className="mt-3 text-[clamp(2.7rem,6vw,4.75rem)] leading-[.94] tracking-[-.035em]">
              if you&apos;re <Mark className="wipe">ready</Mark>
            </h2>
            <p className="mt-4 max-w-[22em] font-serif text-[clamp(1.5rem,2.6vw,2rem)] italic leading-tight opacity-85">
              Let&apos;s make the scroll stop.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {socials.map(([app, handle, url, icon]) => (
                <li key={app}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border-[1.5px] border-ink/15 bg-white/70 px-4 text-[14px] font-medium text-ink transition-colors hover:bg-marker"
                  >
                    <SocialIcon name={icon} />
                    <strong className="font-semibold">{app}</strong>
                    <span className="text-ink/55">{handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="reveal rounded-card border-[1.5px] border-ink/15 bg-white/90 p-5 text-ink shadow-card sm:p-6"
            style={{ '--n': 1 } as CSSProperties}
          >
            <p className="pixel text-[13px] uppercase tracking-[.08em] text-ink/50">
              new message
            </p>
            <div className="mt-4 border-t border-ink/10 pt-4">
              <p className="pixel text-[12px] uppercase tracking-[.08em] text-ink/50">to</p>
              <p className="mt-1 break-all text-[18px] font-semibold select-all">{EMAIL}</p>
            </div>
            <div className="mt-4 border-t border-ink/10 pt-4">
              <p className="pixel text-[12px] uppercase tracking-[.08em] text-ink/50">about</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={item === topic}
                    onClick={() => setTopic(item)}
                    className="min-h-9 cursor-pointer rounded-full bg-[#eef3fb] px-3.5 text-[14px] font-medium transition-colors hover:bg-select aria-pressed:bg-marker"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Button asChild className="min-h-11 px-5 text-[15px]">
                <a href={href}>
                  <Mail /> Write the email
                </a>
              </Button>
              <Button variant="outline" onClick={copy} className="min-h-11 px-5 text-[15px]">
                {copied ? <Check /> : <Copy />}
                <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
