import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState, type CSSProperties } from 'react'
import { sound } from '../../lib/sound'
import { ScrollIndicator } from './ScrollIndicator'

type Props = {
  images: string[]
  alt: string
  caption?: string
  isDark?: boolean
  /** Force single-phone layout (used on small sticky viewports). */
  compact?: boolean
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

export function ScreenshotCarousel({ images, alt, caption, isDark = false, compact = false }: Props) {
  const reduced = useReducedMotion() ?? false
  const [index, setIndex] = useState(0)
  const [wide, setWide] = useState(false)
  const x = useMotionValue(0)
  const xSpring = useSpring(x, { stiffness: 280, damping: 28 })

  useEffect(() => {
    setIndex(0)
    x.set(0)
  }, [images, x])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setWide(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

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

  const fan = !compact && wide && images.length >= 2 && !reduced
  const prevSrc = index > 0 ? images[index - 1] : null
  const nextSrc = index < images.length - 1 ? images[index + 1] : null
  const tilt = reduced ? 0 : SIDE_ROTATE

  const stageMax = fan
    ? images.length >= 3
      ? 'max-w-[480px]'
      : 'max-w-[340px]'
    : 'max-w-[160px] sm:max-w-[200px] lg:max-w-[220px]'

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
          className={`relative flex items-center justify-center py-1 ${
            fan ? 'min-h-[280px] sm:min-h-[360px]' : 'max-h-[38vh] lg:max-h-none'
          }`}
        >
          {fan && prevSrc && (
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

          <motion.div
            key={`center-${images[index]}`}
            initial={{ opacity: 0.6, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            className={`relative z-10 ${fan ? 'w-[46%]' : 'w-full'} ${fan ? '' : 'max-h-[38vh] lg:max-h-none'}`}
          >
            <PhoneShot
              src={images[index]}
              alt={`${alt} — ${index + 1} of ${images.length}`}
              className={fan ? '' : 'max-h-[38vh] w-auto mx-auto lg:max-h-none'}
            />
          </motion.div>

          {fan && nextSrc && (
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
        </motion.div>
      </div>
      {images.length > 1 && (
        <div aria-label="Screenshot navigation" className="mt-2 flex flex-col items-center gap-1.5 lg:mt-3 lg:gap-2">
          <ScrollIndicator count={images.length} active={index} onSelect={go} size="sm" isDark={isDark} />
        </div>
      )}
      {caption && (
        <figcaption className="mt-1.5 text-center font-mono text-[10px] tracking-widest opacity-60 lg:mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
