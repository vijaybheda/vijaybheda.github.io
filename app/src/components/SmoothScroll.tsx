import Lenis from 'lenis'
import { useEffect, useState, type ReactNode } from 'react'
import { LenisProvider } from '../lib/lenis'
import { sound } from '../lib/sound'
import { ScrollProgressRail } from './ScrollProgressRail'

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [scroll, setScroll] = useState(0)
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const instance = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.72,
      touchMultiplier: 0.9,
    })

    setLenis(instance)

    let rafId = 0
    const raf = (time: number) => {
      instance.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    let lastScroll = 0
    let distanceAccum = 0
    const DISTANCE_THRESHOLD = 78
    let lastTickAt = 0
    const TICK_COOLDOWN_MS = 60

    const onScroll = (event: { scroll: number; direction?: number }) => {
      setScroll(event.scroll)
      const current = event.scroll
      const delta = Math.abs(current - lastScroll)
      distanceAccum += delta
      const direction = event.direction ?? (current >= lastScroll ? 1 : -1)
      lastScroll = current
      if (distanceAccum >= DISTANCE_THRESHOLD) {
        const now = performance.now()
        if (now - lastTickAt >= TICK_COOLDOWN_MS) {
          sound.playScrollTick(direction)
          lastTickAt = now
          distanceAccum = 0
        }
      }
    }

    instance.on('scroll', onScroll)

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null
      const anchor = target?.closest('a')
      if (!anchor) return
      const href = anchor.getAttribute('href')
      if (!href || !href.startsWith('#') || href.length < 2) return
      const el = document.querySelector(href)
      if (!el) return
      event.preventDefault()
      instance.scrollTo(el as HTMLElement, { offset: 0, duration: 1.2, immediate: false })
      window.history.pushState(null, '', href)
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('click', onAnchorClick)
      instance.off('scroll', onScroll)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return (
    <LenisProvider lenis={lenis} scroll={scroll}>
      {children}
      <ScrollProgressRail />
    </LenisProvider>
  )
}