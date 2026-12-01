import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent, ReactNode } from 'react'
import { useState } from 'react'
import { sound } from '../../lib/sound'

export function PhoneFrame({ children }: { children: ReactNode; isDark?: boolean }) {
  const reduced = useReducedMotion() ?? false
  const [hot, setHot] = useState(false)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(rawX, { stiffness: 180, damping: 18 })
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(20)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), transparent 46%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawX.set((px - 0.5) * 14)
    rawY.set((0.5 - py) * 10)
    glareX.set(px * 100)
    glareY.set(py * 100)
  }

  const onLeave = () => {
    setHot(false)
    rawX.set(0)
    rawY.set(0)
    glareX.set(50)
    glareY.set(20)
  }

  return (
    <div style={{ perspective: 1200 }} className="mx-auto w-full max-w-[240px]">
      <motion.div
        onPointerMove={onMove}
        onPointerEnter={() => {
          setHot(true)
          sound.playHover()
        }}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={reduced ? undefined : { y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative ${hot ? 'shadow-[0_40px_80px_-28px_rgba(0,0,0,0.5)]' : ''}`}
      >
        {children}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[2rem]"
          style={{ background: glare, opacity: hot && !reduced ? 0.5 : 0 }}
        />
      </motion.div>
    </div>
  )
}