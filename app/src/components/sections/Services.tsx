import { motion, useReducedMotion } from 'framer-motion'
import { SERVICES, STACK } from '../../data/services'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { Reveal } from '../motion/Reveal'
import { CardBody } from '../typography/CardBody'
import { CardTitle } from '../typography/CardTitle'
import { SectionKicker } from '../typography/SectionKicker'
import { SectionTitle } from '../typography/SectionTitle'

export function Services() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false

  return (
    <section id="services" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <SectionKicker>Engineering capabilities</SectionKicker>
      <Reveal as="h2" delay={0.05}>
        <SectionTitle className="mt-4 text-4xl sm:text-5xl">The services I provide.</SectionTitle>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <Reveal key={s.n} delay={0.06 * i}>
            <motion.article
              onMouseEnter={() => sound.playHover()}
              whileHover={reduced ? undefined : { y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={`hover-lift rounded-2xl border p-6 ${
                isDark
                  ? 'border-white/10 bg-white/[0.03] hover:border-[#B5FF66]/70'
                  : 'border-black/10 bg-white/70 hover:border-emerald-600/50'
              }`}
            >
              <p className="font-mono text-[11px] opacity-50">{s.n}</p>
              <CardTitle className="mt-3 text-lg sm:text-xl">{s.title}</CardTitle>
              <CardBody className={`mt-3 text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{s.body}</CardBody>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <SectionKicker className="mt-16">Stack</SectionKicker>
      <SectionTitle as="h3" className="mt-3 text-3xl">
        Tools that earn their place.
      </SectionTitle>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {STACK.map((item) => (
          <motion.li
            key={item.n}
            onMouseEnter={() => sound.playHover()}
            whileHover={reduced ? undefined : { x: 6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={`hover-row flex items-start justify-between gap-4 rounded-xl border px-4 py-4 ${
              isDark ? 'border-white/10 hover:border-white/25' : 'border-black/10 hover:border-black/20'
            }`}
          >
            <div>
              <p className="font-mono text-[10px] opacity-50">{item.n}</p>
              <CardTitle className="hover-row-title mt-1 text-base">{item.title}</CardTitle>
              <CardBody className={`mt-1 text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>{item.body}</CardBody>
            </div>
            <span className="shrink-0 rounded-full bg-[#B5FF66]/80 px-2 py-1 font-mono text-[10px] font-bold text-black">
              {item.tag}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}