import type { CSSProperties } from 'react'

type Kind = 'gull' | 'swallow' | 'sparrow'
type Track = 'a' | 'b' | 'c'

type Bird = {
  kind: Kind
  top: string
  scale: number
  dur: number
  delay: number
  track: Track
  flap: number
  opacity: number
}

const birds: Bird[] = [
  { kind: 'gull', top: '14%', scale: 1.05, dur: 52, delay: -9, track: 'a', flap: 1.15, opacity: 0.5 },
  { kind: 'gull', top: '70%', scale: 0.8, dur: 64, delay: -34, track: 'b', flap: 1.35, opacity: 0.36 },
  { kind: 'swallow', top: '32%', scale: 0.8, dur: 40, delay: -16, track: 'c', flap: 0.72, opacity: 0.52 },
  { kind: 'swallow', top: '56%', scale: 0.65, dur: 47, delay: -30, track: 'b', flap: 0.8, opacity: 0.4 },
  { kind: 'sparrow', top: '22%', scale: 0.62, dur: 44, delay: -28, track: 'a', flap: 0.62, opacity: 0.48 },
  { kind: 'sparrow', top: '44%', scale: 0.55, dur: 37, delay: -6, track: 'c', flap: 0.58, opacity: 0.42 },
  { kind: 'sparrow', top: '80%', scale: 0.7, dur: 58, delay: -44, track: 'b', flap: 0.68, opacity: 0.38 },
]

function BirdShape({ kind }: { kind: Kind }) {
  if (kind === 'gull') {
    return (
      <svg width="48" height="22" viewBox="0 0 48 22" aria-hidden="true">
        <path
          d="M2 11C9 1 15 2 23 11C31 2 37 1 44 11"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    )
  }
  if (kind === 'swallow') {
    return (
      <svg width="40" height="22" viewBox="0 0 40 22" aria-hidden="true">
        <path
          d="M1 4C8 5 14 8 18 13L21 20L24 13C28 8 34 5 39 4C33 7 28 11 20 14C12 11 7 7 1 4Z"
          fill="currentColor"
        />
      </svg>
    )
  }
  return (
    <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true">
      <path
        d="M2 11C7 3 12 5 16 9C20 4 26 5 32 11C27 11 23 13 20 17C17 14 13 11 2 11Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Birds() {
  return (
    <div aria-hidden="true" className="birds">
      {birds.map((bird, index) => (
        <span
          key={`${bird.kind}-${index}`}
          className="bird"
          style={
            {
              '--top': bird.top,
              '--scale': bird.scale,
              '--dur': `${bird.dur}s`,
              '--delay': `${bird.delay}s`,
              '--track': `bird-fly-${bird.track}`,
              '--flap': `${bird.flap}s`,
              '--opacity': bird.opacity,
            } as CSSProperties
          }
        >
          <BirdShape kind={bird.kind} />
        </span>
      ))}
    </div>
  )
}
