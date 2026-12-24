import { Player } from '@remotion/player'
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion'

const ink = '#10182b'
function Scene() {
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()
  const n = Math.round(interpolate(f, [18, 95], [200, 3900], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }))
  const text = n < 1000 ? `${n}` : n === 3900 ? '3.9k' : `${(n / 1000).toFixed(1)}k`
  const pop = (at: number) => spring({ frame: f - at, fps, config: { damping: 13, stiffness: 130 } })
  const sweep = interpolate(f, [92, 112], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) })
  const card = (at: number, title: string, sub: string, y: number, x: number) => (
    <div style={{ position: 'absolute', left: x, top: y, transform: `translateY(${(1 - pop(at)) * 50}px) scale(${0.85 + pop(at) * 0.15})`, opacity: Math.min(1, pop(at) * 1.4), background: '#fff', borderRadius: 26, padding: '22px 30px', boxShadow: '0 14px 34px rgba(38,66,120,.2)', width: 350 }}>
      <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.1 }}>{title}</div>
      <div style={{ fontSize: 29, lineHeight: 1.25, marginTop: 4 }}>{sub}</div>
    </div>
  )
  return (
    <AbsoluteFill style={{ background: '#a9cbf2', color: ink, fontFamily: "'Hanken Grotesk Variable', sans-serif" }}>
      <div style={{ position: 'absolute', left: 48, top: 44, fontSize: 34, fontWeight: 600 }}>@kagemediajapan</div>
      <div style={{ position: 'absolute', left: 48, top: 104, fontSize: 268, lineHeight: 1, letterSpacing: -6, fontFamily: "'Instrument Serif', serif", fontStyle: 'italic', padding: '0 34px 0 14px', background: `linear-gradient(#fce76a,#fce76a) 0 78% / ${sweep}% 58% no-repeat`, fontVariantNumeric: 'tabular-nums' }}>{text}</div>
      <div style={{ position: 'absolute', left: 48, top: 392, fontSize: 38, fontWeight: 600 }}>followers, up from 200+ in 4 months</div>
      {card(112, '250k views', 'on a single video', 516, 48)}
      {card(126, '13K likes', 'in 3 days', 556, 402)}
    </AbsoluteFill>
  )
}
export default function Growth() {
  return <Player component={Scene} durationInFrames={240} fps={30} compositionWidth={800} compositionHeight={760} autoPlay loop={false} initiallyMuted acknowledgeRemotionLicense style={{ width: '100%', height: '100%' }} />
}
