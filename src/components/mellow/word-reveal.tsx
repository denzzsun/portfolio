import { motion, useReducedMotion, useTransform, type MotionValue } from 'motion/react'

type WordRevealProps = {
  text: string
  /** Progress value from 0 to 1 that drives the word-by-word reveal. */
  progress: MotionValue<number>
  fromOpacity?: number
  overlap?: number
  className?: string
}

function Word({
  word,
  progress,
  range,
  fromOpacity,
}: {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  fromOpacity: number
}) {
  const opacity = useTransform(progress, range, [fromOpacity, 1])
  return (
    <motion.span style={{ opacity }}>
      {word}{' '}
    </motion.span>
  )
}

/**
 * A paragraph that reveals word-by-word, scrubbed by a scroll progress value.
 * Adapted from Mellow UI Word Reveal (https://www.mellowui.com/components/word-reveal).
 */
export function WordReveal({
  text,
  progress,
  fromOpacity = 0.13,
  overlap = 3,
  className,
}: WordRevealProps) {
  const reduced = useReducedMotion()
  const words = text.split(/\s+/).filter(Boolean)

  if (reduced) return <p className={className}>{text}</p>

  // Make the last word finish exactly at progress 1.
  const denom = Math.max(1, words.length + overlap - 1)
  return (
    <p className={className}>
      {words.map((word, index) => (
        <Word
          key={index}
          word={word}
          progress={progress}
          range={[index / denom, Math.min((index + overlap) / denom, 1)]}
          fromOpacity={fromOpacity}
        />
      ))}
    </p>
  )
}
