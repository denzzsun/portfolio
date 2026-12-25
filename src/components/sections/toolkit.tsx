import type { CSSProperties } from 'react'
import { GravityTags } from '@/components/mellow/gravity-tags'
import { Mark } from '@/components/window'
import { skills, tools } from '@/lib/content'
import { cn, wrap } from '@/lib/utils'

const tagList = [...tools, ...skills]

export function Toolkit() {
  return (
    <section id="toolkit" tabIndex={-1} className="relative overflow-x-clip">
      <div className={cn(wrap, 'pb-14 pt-14 md:pb-20 md:pt-20')}>
        <div className="grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-[5%]">
          <div className="reveal text-[color:var(--sky-ink,var(--color-ink))] [&_.mark]:text-ink">
            <p className="kicker opacity-70">tools &amp; skills</p>
            <h2 className="h2 mt-3 max-w-[9em] text-left">
              good taste, <Mark className="wipe">sharp tools</Mark>.
            </h2>
            <p className="mt-6 max-w-[29em] text-[clamp(1.15rem,1.7vw,1.36rem)] leading-[1.45] tracking-[-.012em]">
              I edit fast, write tight, and know which trend is worth riding. Tools are just
              tools — the good stuff is knowing what to make people feel.
            </p>
          </div>

          <div
            className="reveal relative mx-auto w-full max-w-[580px]"
            style={{ '--n': 1 } as CSSProperties}
          >
            <GravityTags
              tags={tagList}
              accentTags={tools}
              height={390}
              className="rounded-card border-[1.5px] border-ink/15 bg-white/85 shadow-card"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
