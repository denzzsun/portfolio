import { ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Jump } from '@/components/jump'
import { LiquidSilk } from '@/components/mellow/liquid-silk'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { nav } from '@/lib/content'

const workSections = [
  { id: 'work', label: 'Brands', hint: '30+ global brands' },
  { id: 'kiehls', label: "Highlight", hint: 'Kiehls 1M+ views highlight' },
  { id: 'strategy', label: 'Social Media Strategy', hint: 'Kage Media Japan' },
  { id: 'video-world', label: 'Sample work', hint: 'travel · beauty · fashion · food' },
]

function useCurrentSection() {
  const [current, setCurrent] = useState('home')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const id = (entry.target as HTMLElement).dataset.nav
          if (id) setCurrent(id)
        }
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    document.querySelectorAll('[data-nav]').forEach((element) => {
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return current
}

export function Menu() {
  const current = useCurrentSection()
  const [workOpen, setWorkOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full px-2 pt-2 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-[1240px] items-center overflow-hidden rounded-2xl border border-white/15 bg-[#0c1424] p-1.5 text-white shadow-[0_18px_38px_-18px_#0b142a99,inset_0_1px_0_#ffffff33] md:pl-5"
      >
        <LiquidSilk
          className="absolute inset-0 rounded-2xl"
          speed={0.4}
          intensity={1}
          scale={1.15}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-b from-white/12 via-transparent to-transparent"
        />
        <Jump
          to="home"
          className="relative z-10 mr-auto hidden min-h-11 items-center gap-2.5 pl-1 text-[18px] font-semibold tracking-tight md:flex"
        >
          <span
            aria-hidden
            className="grid size-7 place-items-center rounded-full bg-marker text-[13px] font-bold text-ink"
          >
            d
          </span>
          Denessa Sun
        </Jump>
        {nav.map((item) => {
          const linkClass =
            'relative z-10 flex min-h-11 min-w-0 flex-1 items-center justify-center gap-1 rounded-xl px-1 py-1 text-center text-[13px] font-medium text-white/80 transition-colors hover:bg-white/15 hover:text-white aria-[current]:bg-marker aria-[current]:text-ink aria-[current]:hover:bg-marker md:flex-none md:px-3 lg:gap-2 lg:px-5 lg:text-[16px]'

          if (item.id === 'work') {
            return (
              <DropdownMenu key={item.id} modal={false} open={workOpen} onOpenChange={setWorkOpen}>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label={item.label}
                    data-current={current === item.id ? 'true' : undefined}
                    className={`group ${linkClass} cursor-pointer data-[current]:bg-marker data-[current]:text-ink data-[current]:hover:bg-marker`}
                  >
                    <span aria-hidden className="shrink-0 text-[1.08em] leading-none">
                      {item.emoji}
                    </span>
                    <span className="max-[360px]:hidden lg:hidden">{item.short ?? item.label}</span>
                    <span className="hidden lg:inline">{item.label}</span>
                    <ChevronDown
                      aria-hidden
                      className="size-3.5 shrink-0 opacity-70 transition-transform group-data-[state=open]:rotate-180 max-[360px]:hidden lg:size-4"
                    />
                  </button>
                </DropdownMenuTrigger>
                {/* Closing normally moves focus back to the button, which would stop the scroll to the chosen section. */}
                <DropdownMenuContent
                  align="end"
                  sideOffset={10}
                  className="w-[272px]"
                  onCloseAutoFocus={(event) => {
                    if (document.activeElement?.tagName === 'SECTION') event.preventDefault()
                  }}
                >
                  {workSections.map((section) => (
                    <DropdownMenuItem
                      key={section.id}
                      asChild
                      onSelect={() => setWorkOpen(false)}
                    >
                      <Jump
                        to={section.id}
                        onGo={() => setWorkOpen(false)}
                        className="flex w-full flex-col items-start gap-0.5"
                      >
                        <span className="text-[15px] font-semibold leading-tight">
                          {section.label}
                        </span>
                        <span className="text-[13px] leading-tight text-ink/55">
                          {section.hint}
                        </span>
                      </Jump>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )
          }

          return (
            <Jump
              key={item.id}
              to={item.id}
              aria-label={item.label}
              aria-current={current === item.id ? 'true' : undefined}
              className={linkClass}
            >
              <span aria-hidden className="shrink-0 text-[1.08em] leading-none">
                {item.emoji}
              </span>
              <span className="max-[360px]:hidden lg:hidden">{item.short ?? item.label}</span>
              <span className="hidden lg:inline">{item.label}</span>
            </Jump>
          )
        })}
      </nav>
    </header>
  )
}
