import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { sound } from '../lib/sound'
import { useTheme } from '../lib/theme'

export function Intro({ onComplete }: { onComplete: () => void }) {
  const [leaving, setLeaving] = useState(false)
  const { isDark } = useTheme()

  const finish = () => {
    if (leaving) return
    sound.unlock()
    sound.playClick()
    setLeaving(true)
    setTimeout(onComplete, 400)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLeaving(true)
      setTimeout(onComplete, 500)
    }, 2400)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          onPointerDown={finish}
          onClick={finish}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className={`fixed inset-0 z-50 flex cursor-pointer select-none items-center justify-center transition-colors duration-300 ${
            isDark ? 'bg-[#070707] text-white' : 'bg-[#f6f6f3] text-[#0d0d0d]'
          }`}
        >
          <div className="relative flex h-80 w-80 flex-col items-center justify-center">
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 200 200" fill="none">
              <motion.path
                d="M100,20 C115,20 120,40 135,45 C150,50 165,40 175,55 C185,70 175,85 180,100 C185,115 170,130 165,145 C160,160 145,165 135,175 C125,185 110,175 100,180 C90,175 75,185 65,175 C55,165 40,160 35,145 C30,130 15,115 20,100 C25,85 15,70 25,55 C35,40 50,50 65,45 C80,40 85,20 100,20 Z"
                stroke={isDark ? '#c5ff00' : '#059669'}
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </svg>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="font-display text-4xl tracking-tight"
            >
              Vijay<span className={isDark ? 'text-[#c5ff00]' : 'text-emerald-600'}>.</span>
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-3 font-mono text-[10px] tracking-widest opacity-60"
            >
              ENTER PORTFOLIO
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
