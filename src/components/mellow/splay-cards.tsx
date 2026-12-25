import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'

export type SplayCardsItem = {
  title: string
  meta?: string
  description?: string
  content: ReactNode
}

type SplayCardsProps = {
  items: SplayCardsItem[]
  label: string
  width: number
  height: number
  spacing: number
  splay: number
  lean: number
  padding: number
}

export function SplayCards({
  items,
  label,
  width,
  height,
  spacing,
  splay,
  lean,
  padding,
}: SplayCardsProps) {
  const [active, setActive] = useState<number | null>(null)
  const [reduced, setReduced] = useState(false)
  const rackRef = useRef<HTMLDivElement>(null)
  const count = items.length

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const pick = (clientX: number) => {
    const rect = rackRef.current?.getBoundingClientRect()
    if (!rect) return
    const index = Math.max(0, Math.min(count - 1, Math.floor((clientX - rect.left) / spacing)))
    setActive(index)
  }

  if (reduced) {
    return (
      <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-4">
        {items.map((item) => (
          <figure key={item.title} className="m-0" style={{ width }}>
            <div
              className="overflow-hidden rounded-card border-[1.5px] border-ink/15 bg-[var(--background)] shadow-card"
              style={{ height }}
            >
              {item.content}
            </div>
            <figcaption className="mt-2 text-center font-serif text-base italic text-[var(--ink)]">
              {item.title}
            </figcaption>
          </figure>
        ))}
      </div>
    )
  }

  const activeItem = active !== null ? items[active] : null
  const spring = { type: 'spring', stiffness: 280, damping: 30 } as const

  return (
    <div className="flex flex-col items-center" onMouseLeave={() => setActive(null)}>
      <div style={{ padding: `24px ${splay + padding}px 0` }}>
        <div
          ref={rackRef}
          role="group"
          aria-label={label}
          className="relative"
          style={{ width: width + (count - 1) * spacing, height, perspective: 1100 }}
          onMouseMove={(event) => pick(event.clientX)}
        >
          {items.map((item, index) => {
            const isActive = active === index
            const behind = active !== null && index > active
            return (
              <motion.div
                key={item.title}
                className="absolute top-0"
                initial={{ x: -index * spacing * 0.85 }}
                animate={{ x: 0 }}
                transition={{ ...spring, delay: (count - 1 - index) * 0.07 }}
                style={{
                  left: index * spacing,
                  width,
                  height,
                  zIndex: isActive ? count + 1 : index,
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.div
                  initial={{ rotateY: lean, opacity: 0 }}
                  animate={{
                    x: behind ? splay : 0,
                    z: isActive ? 56 : 0,
                    rotateY: isActive ? lean * 0.1 : lean,
                    opacity: 1,
                  }}
                  transition={{
                    ...spring,
                    opacity: { duration: 0.32, delay: (count - 1 - index) * 0.07 },
                  }}
                  onFocus={() => setActive(index)}
                  onBlur={(event) => {
                    if (!rackRef.current?.contains(event.relatedTarget as Node | null)) {
                      setActive(null)
                    }
                  }}
                  className="relative h-full w-full overflow-hidden rounded-card border-[1.5px] border-ink/15 bg-[var(--background)] shadow-card"
                  style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                >
                  {item.content}
                  <motion.div
                    aria-hidden
                    animate={{ opacity: isActive ? 0 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,transparent_35%,rgba(var(--background-rgb),0.5)_100%)]"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="relative mt-4 flex h-12 w-full items-center justify-center px-2 text-center">
        <AnimatePresence mode="wait" initial={false}>
          {activeItem && (
            <motion.div
              key={activeItem.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {activeItem.meta && (
                <div className="pixel text-[12px] uppercase tracking-[.08em] text-ink/55">
                  {activeItem.meta}
                </div>
              )}
              <div className="font-serif text-xl leading-tight text-[var(--ink)] italic">
                {activeItem.description ?? activeItem.title}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
