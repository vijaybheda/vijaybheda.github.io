import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { sound } from '../../lib/sound'
import { ScrollIndicator } from './ScrollIndicator'

type Props = {
  images: string[]
  alt: string
  caption?: string
  isDark?: boolean
}

const SWIPE_THRESHOLD = 50

export function ScreenshotCarousel({ images, alt, caption, isDark = false }: Props) {
  const reduced = useReducedMotion() ?? false
  const [index, setIndex] = useState(0)
  const x = useMotionValue(0)
  const xSpring = useSpring(x, { stiffness: 280, damping: 28 })

  useEffect(() => {
    setIndex(0)
    x.set(0)
  }, [images, x])

  if (images.length === 0) {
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

  const go = (next: number) => {
    if (next === index) return
    sound.playClick()
    setIndex(next)
    x.set(0)
  }

  const onDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (reduced || images.length < 2) return
    if (info.offset.x < -SWIPE_THRESHOLD && index < images.length - 1) go(index + 1)
    else if (info.offset.x > SWIPE_THRESHOLD && index > 0) go(index - 1)
    else x.set(0)
  }

  return (
    <figure className="mx-auto w-full max-w-[220px]">
      <div
        data-lenis-prevent
        className="touch-pan-x"
        style={{ overscrollBehavior: 'contain' }}
      >
        <motion.div
          drag={reduced || images.length < 2 ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          style={{ x: reduced ? 0 : xSpring }}
          className={`relative overflow-hidden rounded-[2rem] border p-2 shadow-2xl ${
            isDark ? 'border-white/15 bg-black' : 'border-black/10 bg-[#111]'
          }`}
        >
          <div className="absolute left-1/2 top-3 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/50" />
          <img
            key={images[index]}
            src={images[index]}
            alt={`${alt} — ${index + 1} of ${images.length}`}
            className="aspect-[9/19] w-full rounded-[1.5rem] object-cover"
            draggable={false}
          />
        </motion.div>
      </div>
      {images.length > 1 && (
        <div aria-label="Screenshot navigation" className="mt-3 flex flex-col items-center gap-2">
          <ScrollIndicator count={images.length} active={index} onSelect={go} size="sm" isDark={isDark} />
        </div>
      )}
      {caption && (
        <figcaption className="mt-2 text-center font-mono text-[10px] tracking-widest opacity-60">{caption}</figcaption>
      )}
    </figure>
  )
}