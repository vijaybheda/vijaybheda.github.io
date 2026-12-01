import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { lineTransition } from '../../lib/motion'

type Props = {
  children: ReactNode
  delay?: number
  className?: string
  active?: boolean
}

export function LineReveal({ children, delay = 0, className = '', active = true }: Props) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <span className={`block ${className}`}>{children}</span>
  }

  return (
    <span className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: '105%' }}
        animate={active ? { y: 0 } : { y: '105%' }}
        transition={{ ...lineTransition, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}