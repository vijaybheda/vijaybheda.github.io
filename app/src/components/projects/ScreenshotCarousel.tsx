import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState, type CSSProperties } from 'react'
import { sound } from '../../lib/sound'
import { ScrollIndicator } from './ScrollIndicator'

type Props = {
  images: string[]
  alt: string
  caption?: string
  isDark?: boolean
}

const SWIPE_THRESHOLD = 50
const SIDE_ROTATE = 8

function PhoneShot({
  src,
  alt,
  className = '',
  style,
}: {
  src: string
  alt: string
  className?: string
  style?: CSSProperties
}) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`aspect-[9/19] w-full rounded-[1.5rem] object-cover select-none ${className}`}
      style={style}
    />
  )
}

export function ScreenshotCarousel({ images, alt, caption, isDark = false }: Props) {
  const reduced = useReducedMotion() ?? false
  const [index, setIndex] = useState(0)
  const x = useMotionValue(0)
  const xSpring = useSpring(x, { stiffness: 280, damping: 28 })

  useEffect(() => {
    setIndex(0)
    x.set(0)
  }, [images, x])

  if (images.length === 0) return null

  const go = (next: number) => {
    if (next === index || next < 0 || next >= images.length) return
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

  const prevSrc = index > 0 ? images[index - 1] : null
  const nextSrc = index < images.length - 1 ? images[index + 1] : null
  const showSides = images.length >= 2 && !reduced
  const tilt = reduced ? 0 : SIDE_ROTATE

  // Width scales with how many phones we can show
  const stageMax =
    images.length >= 3 ? 'max-w-[480px]' : images.length === 2 ? 'max-w-[340px]' : 'max-w-[220px]'

  return (
    <figure className={`mx-auto w-full ${stageMax}`}>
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
          className="relative flex min-h-[280px] items-center justify-center py-2 sm:min-h-[360px]"
        >
          {/* Left (prev) */}
          {showSides && prevSrc && (
            <motion.div
              key={`left-${prevSrc}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 0.75, x: 0 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute left-0 z-0 w-[38%] origin-bottom"
              style={{ transform: `rotate(-${tilt}deg) scale(0.9)` }}
              aria-hidden
            >
              <PhoneShot src={prevSrc} alt="" className="opacity-90" />
            </motion.div>
          )}

          {/* Center (active) */}
          <motion.div
            key={`center-${images[index]}`}
            initial={{ opacity: 0.6, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            className={`relative z-10 ${images.length >= 2 ? 'w-[46%]' : 'w-full max-w-[220px]'}`}
          >
            <PhoneShot
              src={images[index]}
              alt={`${alt} — ${index + 1} of ${images.length}`}
            />
          </motion.div>

          {/* Right (next) — for exactly 2 images when index is 0, next is the other */}
          {showSides && nextSrc && (
            <motion.div
              key={`right-${nextSrc}`}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 0.75, x: 0 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute right-0 z-0 w-[38%] origin-bottom"
              style={{ transform: `rotate(${tilt}deg) scale(0.9)` }}
              aria-hidden
            >
              <PhoneShot src={nextSrc} alt="" className="opacity-90" />
            </motion.div>
          )}

          {/* 2-image case when on last: show prev on left only (handled). When on first: next on right. */}
          {/* Flat neighbors for reduced motion when 2+ */}
          {reduced && images.length >= 2 && (
            <span className="sr-only">
              Screenshot {index + 1} of {images.length}
            </span>
          )}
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
