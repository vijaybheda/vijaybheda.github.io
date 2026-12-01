import { useLenisScroll } from '../lib/lenis'
import { useTheme } from '../lib/theme'

export function ScrollProgressRail() {
  const { progress } = useLenisScroll()
  const { isDark } = useTheme()

  const top = Math.min(72, Math.max(0, progress * 72))

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed right-3 top-1/2 z-30 hidden h-24 w-1 -translate-y-1/2 rounded-full sm:block ${
        isDark ? 'bg-white/10' : 'bg-black/10'
      }`}
    >
      <div
        className={`absolute left-0 right-0 h-6 rounded-full transition-[top] duration-150 ease-out ${
          isDark ? 'bg-[#B5FF66]' : 'bg-emerald-600'
        }`}
        style={{ top: `${top}px` }}
      />
    </div>
  )
}