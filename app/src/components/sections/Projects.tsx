import { useState } from 'react'
import { PROJECTS } from '../../data/projects'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { PhoneMockup } from '../PhoneMockup'

export function Projects() {
  const { isDark } = useTheme()
  const [active, setActive] = useState(0)
  const project = PROJECTS[active]

  return (
    <section id="projects" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-neutral-500">SELECTED BUILDS · 35+ SHIPPED APPS</p>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">Featured work.</h2>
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
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  sound.playClick()
                  setActive(index)
                }}
                className={`rounded-xl border px-4 py-4 text-left transition ${
                  on
                    ? 'border-[#c5ff00] bg-white text-black'
                    : isDark
                      ? 'border-white/10 bg-white/5 text-neutral-300'
                      : 'border-black/10 bg-white/70 text-neutral-700'
                }`}
              >
                <span className="font-mono text-[10px] opacity-50">{String(index + 1).padStart(2, '0')}</span>
                <span className="mt-1 block text-sm font-semibold">{item.title}</span>
              </button>
            )
          })}
        </div>

        <article className={`grid gap-8 rounded-2xl border p-6 sm:grid-cols-[0.85fr_1.15fr] sm:p-8 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/80'}`}>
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
        </article>
      </div>
    </section>
  )
}
