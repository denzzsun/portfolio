import { Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mark, Photo, Window } from '@/components/window'
import { EMAIL, services } from '@/lib/content'

const socials = [
  ['Instagram', '@denzzsun', 'https://www.instagram.com/denzzsun'],
  ['TikTok', '@denzzzsun', 'https://www.tiktok.com/@denzzzsun'],
  ['YouTube', 'Denessa', 'https://www.youtube.com/@denzzsun'],
] as const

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
    <section
      id="contact"
      data-nav="contact"
      data-sky
      tabIndex={-1}
      className="relative mx-auto max-w-[1240px] px-4 pt-20 md:px-6 md:pt-28"
    >
      <h2 className="h2 text-center">
        if you're <Mark className="wipe">ready</Mark>
      </h2>
      <p className="mt-5 text-center font-serif text-[clamp(2rem,4vw,3rem)] italic leading-tight">
        Let's create magic together!
      </p>
      <div className="relative z-10 mt-10 max-w-[760px] pb-12 md:pb-24 lg:max-w-[56%]">
        <Window title="New message">
          <dl className="divide-y divide-[#d8dce6] px-6 md:px-8">
            <div className="flex flex-wrap items-baseline gap-x-4 py-4">
              <dt className="w-20 text-soft">To</dt>
              <dd className="break-all text-[20px] font-semibold select-all">{EMAIL}</dd>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-3 py-5">
              <dt className="w-20 pt-2 text-soft">About</dt>
              <dd className="flex min-w-0 flex-1 basis-60 flex-wrap gap-2.5">
                {topics.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={item === topic}
                    onClick={() => setTopic(item)}
                    className="min-h-11 cursor-pointer rounded-full bg-[#eaf1fb] px-4.5 text-[17px] font-medium transition-colors hover:bg-select aria-pressed:bg-marker"
                  >
                    {item}
                  </button>
                ))}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3 bg-[#f3f5fa] px-6 py-5 md:px-8">
            <Button asChild>
              <a href={href}>
                <Mail /> Write the email
              </a>
            </Button>
            <Button variant="outline" onClick={copy}>
              {copied ? <Check /> : <Copy />}
              <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span>
            </Button>
          </div>
        </Window>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {socials.map(([app, handle, url]) => (
            <li key={app}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl bg-white px-5 py-3.5 leading-snug shadow-[0_14px_30px_-16px_#1f3c7099] transition-colors hover:bg-marker"
              >
                <strong className="font-semibold">{app}</strong>
                <span className="block text-[17px]">{handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="film mx-auto flex w-full max-w-[420px] rotate-2 gap-3 bg-[#2b2329] px-3 py-8 max-lg:mb-20 lg:absolute lg:bottom-16 lg:right-[285px] lg:w-[172px] lg:-rotate-6 lg:flex-col lg:px-7 lg:py-3">
        <Photo
          name="rome"
          alt="Denessa posing in front of the Colosseum"
          w={1717}
          h={2576}
          sizes="200px"
          className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[50%_82%] lg:w-full"
        />
        <Photo
          name="alps"
          alt="Denessa in a white dress in a green mountain valley"
          w={1717}
          h={2576}
          sizes="200px"
          className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[50%_85%] lg:w-full"
        />
        <Photo
          name="museum"
          alt="Denessa sitting by a tall sunlit window"
          w={1684}
          h={2576}
          sizes="200px"
          className="aspect-[4/5] w-1/3 min-w-0 object-cover object-[45%_85%] lg:w-full"
        />
      </div>
      <img
        src="./media/standing.webp"
        alt=""
        width={393}
        height={1224}
        loading="lazy"
        className="reveal pointer-events-none absolute bottom-0 right-6 hidden h-[84%] w-auto lg:block"
      />
    </section>
  )
}
