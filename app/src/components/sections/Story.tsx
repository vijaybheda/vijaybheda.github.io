import { motion, useReducedMotion } from 'framer-motion'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { MarqueeBand } from '../motion/MarqueeBand'
import { Reveal } from '../motion/Reveal'
import { CardBody } from '../typography/CardBody'
import { CardTitle } from '../typography/CardTitle'
import { SectionKicker } from '../typography/SectionKicker'
import { SectionTitle } from '../typography/SectionTitle'

const STEPS = [
  {
    kicker: '01 / A clear direction',
    title: 'Imagine',
    body: 'Start with the product problem — users, devices, offline constraints — and the mobile surface that has to feel native on both platforms.',
  },
  {
    kicker: '02 / Thoughtfully built',
    title: 'Engineer',
    body: 'Flutter architecture, MethodChannel hardware bridges, offline sync, and multi-flavour pipelines that keep teams shipping.',
  },
  {
    kicker: '03 / Something real',
    title: 'Launch',
    body: 'Ship to real users and real stores — 35+ apps, 100k+ DAU products, and mentoring that sticks after release.',
  },
]

const TICKER_A =
  'BLoC · REPOSITORY · BLE GATT · CORENFC · SQLITE SYNC · MULTI-FLAVOUR · FASTLANE · WEBSOCKET ·  '
const TICKER_B =
  'METHODCHANNEL · SHOREBIRD · OFFLINE-FIRST · TUYA IOT · THERMAL PRINT · PDA SCAN · CI/CD ·  '

export function Story() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false

  return (
    <section id="story" className={`relative overflow-hidden border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <MarqueeBand className="pointer-events-none absolute left-0 top-[12%] w-full opacity-[0.12]" speed={48} size="xl">
        <span className="mx-6">{TICKER_A}</span>
      </MarqueeBand>
      <MarqueeBand className="pointer-events-none absolute left-0 top-[42%] w-full opacity-[0.1]" speed={56} size="xl">
        <span className="mx-6">{TICKER_B}</span>
      </MarqueeBand>

      <div className="relative z-10">
        <SectionKicker>From idea to something real</SectionKicker>
        <Reveal as="h2" delay={0.05}>
          <SectionTitle className="mt-4 max-w-3xl text-4xl sm:text-5xl">Imagine, engineer, launch.</SectionTitle>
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
                    ? 'border-white/10 bg-white/[0.03] hover:border-[#B5FF66]/50'
                    : 'border-black/10 bg-white/60 hover:border-emerald-600/40'
                }`}
              >
                <p className="text-kicker !text-[10px] !normal-case">{step.kicker}</p>
                <CardTitle className="mt-4 text-2xl">
                  {step.title}
                  <span className="text-emerald-600 dark:text-[#B5FF66]">.</span>
                </CardTitle>
                <CardBody className={`mt-3 text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{step.body}</CardBody>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}