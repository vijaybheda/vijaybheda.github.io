import { motion, useReducedMotion } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { useRef, useState } from 'react'
import { sound } from '../../lib/sound'

type Common = {
  children: ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  'aria-label'?: string
}

type AnchorProps = Common & {
  as: 'a'
  href: string
  target?: string
  rel?: string
}

type ButtonProps = Common & {
  as: 'button'
  type?: 'button' | 'submit'
  href?: never
}

type DivProps = Common & {
  as?: 'div'
  href?: never
}

type Props = AnchorProps | ButtonProps | DivProps

export function Magnetic(props: Props) {
  const { children, className = '', strength = 12, onClick, 'aria-label': ariaLabel } = props
  const as = props.as ?? 'div'
  const reduced = useReducedMotion() ?? false
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const aRef = useRef<HTMLAnchorElement>(null)
  const bRef = useRef<HTMLButtonElement>(null)
  const dRef = useRef<HTMLDivElement>(null)

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setOffset({
      x: (x / (rect.width / 2)) * strength,
      y: (y / (rect.height / 2)) * strength,
    })
  }

  const reset = () => setOffset({ x: 0, y: 0 })

  const motionProps = {
    className: `inline-flex ${className}`,
    onPointerMove: onMove,
    onPointerLeave: reset,
    onMouseEnter: () => sound.playHover(),
    onClick,
    'aria-label': ariaLabel,
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring' as const, stiffness: 280, damping: 22, mass: 0.4 },
    whileHover: reduced ? undefined : { scale: 1.03 },
    whileTap: { scale: 0.97 },
  }

  if (as === 'a' && props.as === 'a') {
    return (
      <motion.a ref={aRef} href={props.href} target={props.target} rel={props.rel} {...motionProps}>
        {children}
      </motion.a>
    )
  }

  if (as === 'button') {
    return (
      <motion.button ref={bRef} type={props.as === 'button' ? props.type ?? 'button' : 'button'} {...motionProps}>
        {children}
      </motion.button>
    )
  }

  return (
    <motion.div ref={dRef} {...motionProps}>
      {children}
    </motion.div>
  )
}