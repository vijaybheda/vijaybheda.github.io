import { useTheme } from '../../lib/theme'

const SERVICES = [
  {
    n: '01',
    title: 'FLUTTER PRODUCT ENGINEERING',
    body: 'End-to-end Flutter apps with BLoC / VGV / Clean Architecture — feature modules, store releases, and code that stays reviewable after the deadline.',
  },
  {
    n: '02',
    title: 'HARDWARE & NATIVE BRIDGES',
    body: 'BLE, NFC, thermal printers, PDA scanners, StoreKit / Play Billing — MethodChannel and EventChannel work in Kotlin and Swift when the product has to talk to real devices.',
  },
  {
    n: '03',
    title: 'PERFORMANCE, OFFLINE & MOTION',
    body: 'Startup budgets, isolates, payload compression, offline-first SQLite sync, plus polish that users feel — smooth lists, haptics-friendly flows, and micro-interactions that confirm every tap.',
  },
  {
    n: '04',
    title: 'TEAM LEADERSHIP & ENABLEMENT',
    body: 'Led 4 Flutter developers at BOSC Techlabs, mentored Android engineers into Flutter, and set delivery rituals that survive client pressure and multi-flavour releases.',
  },
]

const STACK = [
  { n: '01', title: 'Flutter & Dart', tag: 'Core', body: 'One codebase, crafted for both platforms.' },
  { n: '02', title: 'BLoC / VGV / Clean Arch', tag: 'State', body: 'Predictable layers from widget to network.' },
  { n: '03', title: 'Kotlin · Swift bridges', tag: 'Native', body: 'MethodChannel / EventChannel without wrappers.' },
  { n: '04', title: 'BLE · NFC · printers', tag: 'Hardware', body: 'Protocol-level work when SDKs fall short.' },
  { n: '05', title: 'Firebase · SQLite · sockets', tag: 'Data', body: 'Offline-first sync and live dispatch paths.' },
  { n: '06', title: 'Fastlane · Shorebird · CI/CD', tag: 'Release', body: 'Multi-flavour builds and OTA Dart patches.' },
  { n: '07', title: 'Isolates · CustomPainter', tag: 'Perf', body: 'Heavy work off the UI thread; bespoke rendering.' },
  { n: '08', title: 'AI-assisted engineering', tag: 'Craft', body: 'Spec-driven SOPs, agent rules, token-aware workflows.' },
]

export function Services() {
  const { isDark } = useTheme()

  return (
    <section id="services" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">ENGINEERING CAPABILITIES // READY TO SHIP</p>
      <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">The services I provide.</h2>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {SERVICES.map((s) => (
          <article
            key={s.n}
            className={`rounded-2xl border p-6 transition hover:border-[#c5ff00] ${
              isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/70'
            }`}
          >
            <p className="font-mono text-[11px] opacity-50">{s.n}</p>
            <h3 className="mt-3 text-lg font-bold tracking-wide">{s.title}</h3>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{s.body}</p>
          </article>
        ))}
      </div>

      <p className="mt-16 font-mono text-[11px] tracking-widest text-neutral-500">STACK</p>
      <h3 className="mt-3 font-display text-3xl tracking-tight">Tools that earn their place.</h3>
      <ul className="mt-8 grid gap-3 md:grid-cols-2">
        {STACK.map((item) => (
          <li
            key={item.n}
            className={`flex items-start justify-between gap-4 rounded-xl border px-4 py-4 ${
              isDark ? 'border-white/10' : 'border-black/10'
            }`}
          >
            <div>
              <p className="font-mono text-[10px] opacity-50">{item.n}</p>
              <p className="mt-1 font-semibold">{item.title}</p>
              <p className={`mt-1 text-sm ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>{item.body}</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#c5ff00]/80 px-2 py-1 font-mono text-[10px] font-bold text-black">
              {item.tag}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
