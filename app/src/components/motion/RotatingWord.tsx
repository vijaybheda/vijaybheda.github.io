import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { easeOut } from '../../lib/motion'

const WORDS = ['impactful', 'user-centred', 'offline-ready', 'hardware-aware', 'production-grade', 'scalable'] as const

type Props = {
  className?: string
  intervalMs?: number
  paused?: boolean
}

export function RotatingWord({ className = '', intervalMs = 2800, paused = false }: Props) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (reduced || paused) return
    const id = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, paused, reduced])

  if (reduced) {
    return <span className={className}>{WORDS[0]}</span>
  }

  return (
    <span className={`relative inline-block italic ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={WORDS[index]}
          initial={{ opacity: 0, y: '0.35em', filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: '-0.35em', filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: easeOut }}
          className="inline-block"
        >
          {WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}