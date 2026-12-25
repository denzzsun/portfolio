import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react'
import { useInView, useMotionValue, useSpring } from 'motion/react'
import { cn } from '@/lib/utils'

type NumberTickerProps = ComponentPropsWithoutRef<'span'> & {
  value: number
  startValue?: number
  direction?: 'up' | 'down'
  delay?: number
  decimalPlaces?: number
}

function formatNumber(value: number, decimalPlaces: number) {
  return Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(Number(value.toFixed(decimalPlaces)))
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = 'up',
  delay = 0,
  className,
  decimalPlaces = 0,
  style,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)
  const initialValue = direction === 'down' ? value : startValue
  const motionValue = useMotionValue(initialValue)
  const springValue = useSpring(motionValue, { damping: 60, stiffness: 100 })
  const isInView = useInView(ref, { once: true, margin: '0px' })
  const finalText = formatNumber(value, decimalPlaces)
  const initialText = formatNumber(initialValue, decimalPlaces)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !isInView) return
    const timer = setTimeout(() => {
      started.current = true
      motionValue.set(direction === 'down' ? startValue : value)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [isInView, motionValue, delay, value, direction, startValue])

  useEffect(
    () =>
      springValue.on('change', (latest) => {
        if (started.current && ref.current) {
          ref.current.textContent = formatNumber(latest, decimalPlaces)
        }
      }),
    [springValue, decimalPlaces],
  )

  const minWidth = finalText.length > initialText.length ? `${finalText.length}ch` : undefined

  return (
    <span
      ref={ref}
      className={cn('inline-block tabular-nums', className)}
      style={{ minWidth, ...style }}
      {...props}
    >
      {finalText}
    </span>
  )
}
