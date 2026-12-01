import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { PROJECTS } from '../../data/projects'
import { sound } from '../../lib/sound'
import { easeOut } from '../../lib/motion'
import { useTheme } from '../../lib/theme'
import { PhoneMockup } from '../PhoneMockup'
import { Reveal } from '../motion/Reveal'

export function Projects() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]

  return (
    <section id="projects" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-neutral-500">SELECTED BUILDS · 35+ SHIPPED APPS</p>
          <Reveal as="h2" delay={0.05} className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            Featured work.
          </Reveal>
          <p className={`mt-3 max-w-xl text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            Client work described by sector and outcome. Product brand names and store links stay private under NDA.
          </p>
        </div>
        <p className="font-mono text-[11px] tracking-widest opacity-60">
          {String(active + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')} · CLICK TO SWITCH
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="flex max-h-[560px] flex-col gap-2 overflow-y-auto pr-1">
          {PROJECTS.map((item, index) => {
            const on = index === active
            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => sound.playHover()}
                onClick={() => {
                  sound.playClick()
                  setActive(index)
                }}
                whileHover={reduced || on ? undefined : { x: 8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={`hover-row rounded-xl border px-4 py-4 text-left ${
                  on
                    ? 'border-[#c5ff00] bg-white text-black'
                    : isDark
                      ? 'border-white/10 bg-white/5 text-neutral-300 hover:border-white/25'
                      : 'border-black/10 bg-white/70 text-neutral-700 hover:border-black/25'
                }`}
              >
                <span className="font-mono text-[10px] opacity-50">{String(index + 1).padStart(2, '0')}</span>
                <span className="hover-row-title mt-1 block text-sm font-semibold">{item.title}</span>
              </motion.button>
            )
          })}
        </div>

        <article
          className={`grid gap-8 rounded-2xl border p-6 sm:grid-cols-[0.85fr_1.15fr] sm:p-8 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/80'}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={reduced ? false : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.45, ease: easeOut }}
              className="contents"
            >
              <PhoneMockup
                src={project.image}
                alt={project.heading}
                caption={project.imageCaption}
                isDark={isDark}
              />
              <div>
                <p className="font-mono text-[10px] tracking-widest opacity-60">{project.kicker}</p>
                <h3 className="mt-3 font-display text-3xl tracking-tight">{project.heading}</h3>
                <p className={`mt-4 leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{project.body}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className={`rounded-full px-3 py-1 font-mono text-[10px] ${isDark ? 'bg-white/10' : 'bg-black/5'}`}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 font-mono text-[10px] tracking-widest opacity-40">
                  NDA · STORE LISTINGS NOT SHOWN
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </section>
  )
}
