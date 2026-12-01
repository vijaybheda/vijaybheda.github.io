import Lenis from 'lenis'
import { createContext, useContext, type ReactNode } from 'react'

type LenisContextValue = {
  scrollTo: (target: number | string | HTMLElement, options?: { offset?: number; duration?: number }) => void
  scroll: number
}

const LenisContext = createContext<LenisContextValue | null>(null)

export function LenisProvider({
  lenis,
  scroll,
  children,
}: {
  lenis: Lenis | null
  scroll: number
  children: ReactNode
}) {
  const scrollTo: LenisContextValue['scrollTo'] = (target, options) => {
    if (!lenis) {
      if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
      return
    }
    lenis.scrollTo(target, { offset: options?.offset ?? 0, duration: options?.duration ?? 1.2 })
  }

  return <LenisContext.Provider value={{ scrollTo, scroll }}>{children}</LenisContext.Provider>
}

export function useLenisScroll() {
  const ctx = useContext(LenisContext)
  if (!ctx) {
    return {
      scrollTo: (target: number | string | HTMLElement) => {
        if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'smooth' })
        else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
        else target.scrollIntoView({ behavior: 'smooth' })
      },
      scroll: typeof window !== 'undefined' ? window.scrollY : 0,
      progress: 0,
    }
  }
  const doc = typeof document !== 'undefined' ? document.documentElement.scrollHeight - window.innerHeight : 1
  return { ...ctx, progress: doc > 0 ? ctx.scroll / doc : 0 }
}