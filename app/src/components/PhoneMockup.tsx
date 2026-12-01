import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { PointerEvent } from 'react'
import { useState } from 'react'
import { sound } from '../lib/sound'

type PhoneMockupProps = {
  src?: string
  alt: string
  caption?: string
  isDark?: boolean
}

export function PhoneMockup({ src, alt, caption, isDark = false }: PhoneMockupProps) {
  const reduced = useReducedMotion() ?? false
  const [hot, setHot] = useState(false)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const rotateX = useSpring(rawY, { stiffness: 180, damping: 18 })
  const rotateY = useSpring(rawX, { stiffness: 180, damping: 18 })
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(20)
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.32), transparent 46%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    rawX.set((px - 0.5) * 18)
    rawY.set((0.5 - py) * 14)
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

  if (!src) {
    return (
      <div
        className={`flex aspect-[9/19] w-full max-w-[220px] items-center justify-center rounded-[2rem] border border-dashed text-center font-mono text-[10px] tracking-widest opacity-50 ${
          isDark ? 'border-white/20' : 'border-black/20'
        }`}
      >
        SCREEN
        <br />
        COMING SOON
      </div>
    )
  }

  return (
    <figure className="mx-auto w-full max-w-[220px]" style={{ perspective: 1200 }}>
      <motion.div
        onPointerMove={onMove}
        onPointerEnter={() => {
          setHot(true)
          sound.playHover()
        }}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        className={`relative overflow-hidden rounded-[2rem] border p-2 shadow-2xl transition-shadow duration-500 ${
          hot ? 'shadow-[0_40px_80px_-28px_rgba(0,0,0,0.55)]' : ''
        } ${isDark ? 'border-white/15 bg-black' : 'border-black/10 bg-[#111]'}`}
      >
        <div className="absolute left-1/2 top-3 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/50" />
        <img
          src={src}
          alt={alt}
          className="aspect-[9/19] w-full rounded-[1.5rem] object-cover"
          loading="lazy"
          draggable={false}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-2 rounded-[1.5rem]"
          style={{ background: glare, opacity: hot && !reduced ? 1 : 0 }}
        />
      </motion.div>
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-[10px] tracking-widest opacity-60">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}