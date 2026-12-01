import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { sound } from '../../lib/sound'
import { easeOut } from '../../lib/motion'
import { useTheme } from '../../lib/theme'
import { Reveal } from '../motion/Reveal'

const PANELS = [
  {
    id: 'arch',
    tab: '01. ARCHITECTURE & STATE',
    kicker: '01 / BLOC + VGV + CLEAN ARCHITECTURE',
    title: 'Architecture that survives real products',
    body: 'BLoC, VGV (Client–Repository) and Clean Architecture across media, fundraising and multi-brand apps — keeping feeds stable under heavy payloads and teams shipping without architecture thrash.',
    features: [
      ['BLoC / VGV', 'Client–Repository boundaries'],
      ['Clean Architecture', 'Testable feature modules'],
      ['Subscription UI', 'Premium / free / guest gating'],
      ['Team standards', 'Reviews and mentoring'],
    ],
  },
  {
    id: 'hardware',
    tab: '02. HARDWARE & NATIVE',
    kicker: '02 / BLE · NFC · PRINTERS · PDA',
    title: 'Hardware where no SDK exists',
    body: 'MethodChannel and EventChannel bridges in Kotlin and Swift — BLE/GATT, Bluetooth Classic, CoreNFC/NDEF, LAN/WAN thermal printers and industrial PDA barcode scanners at the protocol level.',
    features: [
      ['BLE / Classic', 'Pairing & provisioning'],
      ['CoreNFC', 'NDEF encode / decode'],
      ['Thermal printers', 'LAN/WAN + Bluetooth'],
      ['IAP bridges', 'StoreKit & Play Billing'],
    ],
  },
  {
    id: 'delivery',
    tab: '03. CI/CD & FLAVOURS',
    kicker: '03 / PIPELINES THAT SHIP',
    title: 'Multi-flavour release systems',
    body: 'Configured multi-flavour CI/CD with automated versioning, signing and store deployment — including white-label brands that share one codebase and cut cross-brand maintenance by 66%.',
    features: [
      ['Multi-flavour', 'Per-brand IDs & icons'],
      ['Fastlane', 'Release automation'],
      ['Shorebird', 'OTA Dart patches'],
      ['QA gates', 'Signing & versioning'],
    ],
  },
  {
    id: 'scale',
    tab: '04. PERFORMANCE AT SCALE',
    kicker: '04 / REAL USERS, REAL LOAD',
    title: 'Measured wins on live traffic',
    body: '30% faster load on a 100k+ DAU news app, 40% better network transfer via payload compression, 50% faster payment flows, and 99.5% real-time socket uptime on dispatch products.',
    features: [
      ['Startup budget', 'Memory & render fixes'],
      ['Compression', 'Inspection payloads'],
      ['Offline-first', 'SQLite sync engines'],
      ['Sockets', 'Phoenix / WebSockets'],
    ],
  },
]

export function Engine() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion()
  const [active, setActive] = useState(PANELS[0].id)
  const panel = PANELS.find((p) => p.id === active) ?? PANELS[0]

  return (
    <section id="engine" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">THE THINKING BEHIND THE BUILD</p>
      <Reveal as="h2" delay={0.05} className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
        Inside the Flutter engine.
      </Reveal>
      <p className={`mt-4 max-w-2xl ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
        Four pillars from the CV — architecture, hardware bridges, release systems, and production-scale performance.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-2">
          {PANELS.map((item) => {
            const on = item.id === active
            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => sound.playHover()}
                onClick={() => {
                  sound.playClick()
                  setActive(item.id)
                }}
                whileHover={reduced || on ? undefined : { x: 8 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                className={`hover-row rounded-xl border px-4 py-3 text-left font-mono text-[11px] tracking-wide ${
                  on
                    ? 'border-[#B5FF66] bg-white text-[#0d0d0d]'
                    : isDark
                      ? 'border-white/10 bg-white/5 text-neutral-400 hover:border-white/25'
                      : 'border-black/10 bg-white/70 text-neutral-600 hover:border-black/25'
                }`}
              >
                {item.tab}
              </motion.button>
            )
          })}
        </div>

        <article className={`rounded-2xl border p-6 sm:p-8 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/80'}`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={panel.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              <p className="font-mono text-[10px] tracking-widest opacity-60">{panel.kicker}</p>
              <h3 className="text-card-title mt-3 text-2xl">{panel.title}</h3>
              <p className={`mt-4 max-w-2xl leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{panel.body}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {panel.features.map(([title, sub]) => (
                  <li
                    key={title}
                    className={`hover-lift rounded-xl border p-4 ${
                      isDark ? 'border-white/10 hover:border-[#B5FF66]/40' : 'border-black/10 hover:border-emerald-600/40'
                    }`}
                  >
                    <strong className="block text-sm">{title}</strong>
                    <span className="mt-1 block text-xs opacity-70">{sub}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </article>
      </div>
    </section>
  )
}
