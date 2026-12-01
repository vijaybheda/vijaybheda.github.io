import { motion, useReducedMotion } from 'framer-motion'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { Reveal } from '../motion/Reveal'

const ROLES = [
  {
    dates: 'AUG 2025 — NOV 2026',
    title: 'Senior Software Engineer',
    org: 'Impero IT Services',
    city: 'Ahmedabad, Gujarat',
    url: 'https://imperoit.com/',
    body: 'Guiding the engineering team on Flutter architecture, code quality, and where AI tooling genuinely saves development time. Delivering client-facing Flutter applications end to end — from requirement and technical specification through store deployment.',
  },
  {
    dates: 'MAR 2022 — JUL 2025',
    title: 'Senior Software Engineer',
    org: 'BOSC Techlabs Pvt Ltd',
    city: 'Gandhinagar, Gujarat',
    url: 'https://bosctechlabs.com/',
    body: 'Led a team of 4 Flutter developers under Agile Scrum and delivered 3 client projects on schedule with zero critical bugs. Cut app load time by 30% on a 100k+ DAU product, built subscription-aware dynamic UI with feature gating, and owned multi-flavour CI/CD with automated versioning, signing and release management.',
  },
  {
    dates: 'APR 2021 — FEB 2022',
    title: 'Flutter App Developer',
    org: 'AppWorld Infotech Pvt Ltd',
    city: 'Surat, Gujarat',
    url: 'https://www.appworldinfotech.com/',
    body: 'Joined as the company\'s first Flutter developer and established its Flutter practice. Trained 2 native Android developers into production-ready Flutter engineers and closed platform gaps with MethodChannel bridges, including in-app purchase flows.',
  },
  {
    dates: 'JUL 2019 — MAR 2021',
    title: 'Android + Flutter Mobile Developer',
    org: 'Cygnux Softtech Pvt Ltd',
    city: 'Surat, Gujarat',
    url: 'https://cygnux.in/',
    body: 'Started in native Android (Java/Kotlin) and moved into Flutter as it reached production readiness. Built enterprise transit, compliance and logistics applications with dynamic, data-driven interfaces.',
  },
]

export function Experience() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false

  return (
    <section id="experience" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">LEARNING • BUILDING • SHIPPING</p>
      <Reveal as="h2" delay={0.05} className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
        Career journey.
      </Reveal>
      <ol className="mt-12 list-none space-y-6">
        {ROLES.map((role, i) => (
          <li key={`${role.org}-${role.dates}`}>
            <Reveal delay={0.08 * i}>
              <motion.div
                onMouseEnter={() => sound.playHover()}
                whileHover={reduced ? undefined : { y: -3, x: 4 }}
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className={`hover-lift rounded-2xl border p-6 ${
                  isDark
                    ? 'border-white/10 bg-white/[0.03] hover:border-[#B5FF66]/45'
                    : 'border-black/10 bg-white/70 hover:border-emerald-600/35'
                }`}
              >
                <p className="font-mono text-[10px] tracking-widest opacity-60">{role.dates}</p>
                <h3 className="mt-2 text-xl font-bold">{role.title}</h3>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono text-xs">
                  <a
                    href={role.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => sound.playHover()}
                    onClick={() => sound.playClick()}
                    className={`inline-flex items-center gap-1 ${
                      isDark ? 'text-[#B5FF66]' : 'text-emerald-700'
                    }`}
                  >
                    {role.org} <span aria-hidden className="hover-arrow inline-block">↗</span>
                  </a>
                  <span className={isDark ? 'text-neutral-500' : 'text-neutral-500'}>· {role.city}</span>
                </p>
                <p className={`mt-3 max-w-3xl text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
                  {role.body}
                </p>
              </motion.div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
