import { motion, useReducedMotion } from 'framer-motion'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { Reveal } from '../motion/Reveal'

const STEPS = [
  {
    kicker: '01 / A CLEAR DIRECTION',
    title: 'IMAGINE.',
    body: 'Start with the product problem — users, devices, offline constraints — and the mobile surface that has to feel native on both platforms.',
  },
  {
    kicker: '02 / THOUGHTFULLY BUILT',
    title: 'ENGINEER.',
    body: 'Flutter architecture, MethodChannel hardware bridges, offline sync, and multi-flavour pipelines that keep teams shipping.',
  },
  {
    kicker: '03 / SOMETHING REAL',
    title: 'LAUNCH.',
    body: 'Ship to real users and real stores — 35+ apps, 100k+ DAU products, and mentoring that sticks after release.',
  },
]

export function Story() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false

  return (
    <section id="story" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">FROM IDEA TO SOMETHING REAL</p>
      <Reveal as="h2" delay={0.05} className="mt-4 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
        Imagine, engineer, launch.
      </Reveal>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <Reveal key={step.title} delay={0.1 * i}>
            <motion.article
              onMouseEnter={() => sound.playHover()}
              whileHover={reduced ? undefined : { y: -6 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={`hover-lift rounded-2xl border p-6 ${
                isDark
                  ? 'border-white/10 bg-white/[0.03] hover:border-[#c5ff00]/50'
                  : 'border-black/10 bg-white/60 hover:border-emerald-600/40'
              }`}
            >
              <p className="font-mono text-[10px] tracking-widest opacity-60">{step.kicker}</p>
              <h3 className="mt-4 font-display text-2xl font-bold">{step.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{step.body}</p>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}