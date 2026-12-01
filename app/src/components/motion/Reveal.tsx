import { motion, useInView, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { useRef } from 'react'
import { revealTransition } from '../../lib/motion'

const motionMap = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
} as const

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  as?: keyof typeof motionMap
}

export function Reveal({ children, className, delay = 0, as = 'div' }: Props) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -6% 0px', amount: 0.08 })
  const reduced = useReducedMotion() ?? false
  const show = reduced || inView
  const Component = motionMap[as]

  return (
    <Component
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ ...revealTransition, delay }}
    >
      {children}
    </Component>
  )
}