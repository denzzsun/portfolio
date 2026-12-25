import { useEffect, useState } from 'react'
import { Jump } from '@/components/jump'
import { nav } from '@/lib/content'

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
    document.querySelectorAll('[data-nav]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return current
}

export function Menu() {
  const current = useCurrentSection()

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-2 pt-2 md:px-6 md:pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1240px] items-center rounded-2xl bg-white p-1.5 shadow-[0_10px_30px_-10px_#1f3c7066] ring-1 ring-[#1f3c701f] md:pl-5"
      >
        <Jump
          to="home"
          className="mr-auto hidden min-h-11 items-center text-[18px] font-semibold tracking-tight md:flex"
        >
          Denessa Sun
        </Jump>
        {nav.map((item) => (
          <Jump
            key={item.id}
            to={item.id}
            aria-current={current === item.id ? 'true' : undefined}
            className="flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-xl px-1 text-[15px] font-medium transition-colors hover:bg-select aria-[current]:bg-marker md:flex-none md:px-5 md:text-[17px]"
          >
            <span className="sm:hidden">{item.short ?? item.label}</span>
            <span className="hidden sm:inline">{item.label}</span>
          </Jump>
        ))}
      </nav>
    </header>
  )
}
