import { useEffect, useRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'motion/react'

type NumberTickerProps = {
  value: number
  startValue?: number
  decimalPlaces?: number
}

function formatNumber(value: number, decimalPlaces: number) {
  return Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(value.toFixed(decimalPlaces)))
}

export function NumberTicker({ value, startValue = 0, decimalPlaces = 0 }: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(startValue)
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 })
  const isInView = useInView(ref, { once: true, margin: '0px' })
  const finalText = formatNumber(value, decimalPlaces)
  const initialText = formatNumber(startValue, decimalPlaces)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !isInView) return
    motionValue.set(value)
  }, [isInView, motionValue, value])

  useEffect(
    () =>
      springValue.on('change', (latest) => {
        if (ref.current) ref.current.textContent = formatNumber(latest, decimalPlaces)
      }),
    [springValue, decimalPlaces],
  )

  const minWidth = finalText.length > initialText.length ? `${finalText.length}ch` : undefined

  return (
    <span ref={ref} className="inline-block tabular-nums" style={{ minWidth }}>
      {finalText}
    </span>
  )
}
