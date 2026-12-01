import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'

const TECH = [
  'Flutter',
  'Dart',
  'Kotlin',
  'Swift',
  'Java',
  'BLoC',
  'VGV',
  'Clean Architecture',
  'Riverpod',
  'GetX',
  'Provider',
  'MVVM',
  'Repository pattern',
  'MethodChannel',
  'EventChannel',
  'BLE',
  'NFC',
  'Firebase',
  'Firestore',
  'SQLite',
  'encrypted SQLite',
  'WebSockets',
  'Phoenix Socket',
  'FCM',
  'REST APIs',
  'Google Maps',
  'WebView',
  'CustomPainter',
  'Isolates',
  'Widget tests',
  'StoreKit',
  'Play Billing',
  'Gradle',
  'CocoaPods',
  'Fastlane',
  'Shorebird',
  'CI/CD',
  'FlutterFlow',
  'Android Studio',
  'Xcode',
  'GitHub',
  'GitLab',
  'Bitbucket',
  'Agile Scrum',
]

export function About() {
  const { isDark } = useTheme()

  return (
    <section id="about" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">01 // WHO I AM</p>
      <p className="mt-2 font-mono text-[11px] tracking-widest text-emerald-600 dark:text-[#c5ff00]">
        [ STATUS: OPEN TO SENIOR MOBILE ENGINEERING ROLES ]
      </p>
      <p className="mt-4 font-mono text-xs tracking-wide opacity-70">
        VIJAY BHEDA // SENIOR SOFTWARE ENGINEER — FLUTTER &amp; NATIVE ANDROID
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr]">
        <div>
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
            About <span className={isDark ? 'text-[#c5ff00]' : 'text-emerald-600'}>Vijay.</span>
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-black/80 px-3 py-1 font-mono text-[10px] text-white dark:bg-white/10">
            <span className="h-2 w-2 rounded-full bg-emerald-400" /> ONLINE // ACTIVE
          </p>
          <h3 className="mt-8 max-w-xl text-2xl font-bold leading-snug sm:text-3xl">
            WHERE FLUTTER ARCHITECTURE MEETS HARDWARE THAT HAS NO SDK.
          </h3>
          <p className={`mt-5 max-w-2xl leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
            Senior mobile engineer with 7+ years and 35+ shipped production applications across media, fundraising,
            automotive dispatch, supply-chain, smart-home IoT, GovTech and FinTech. Deep in Flutter (BLoC, VGV, Clean
            Architecture) and equally at home writing MethodChannel / EventChannel bridges in Kotlin and Swift —
            including BLE, NFC, thermal printers and industrial PDA scanners.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#engine"
              onClick={() => sound.playClick()}
              className={`rounded-full border px-5 py-2 font-mono text-xs font-bold ${
                isDark ? 'border-white/20 bg-white/5' : 'border-black/20 bg-neutral-100'
              }`}
            >
              FLUTTER ENGINE
            </a>
            <a
              href="https://linkedin.com/in/vijaybheda"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="rounded-full border border-[#c5ff00] bg-[#c5ff00] px-5 py-2 font-mono text-xs font-bold text-black"
            >
              RESUME / LINKEDIN
            </a>
          </div>
        </div>

        <aside className="grid gap-4">
          {[
            { label: 'SHIPPED', value: '35+ APPS', sub: 'Across 25 products' },
            { label: 'SCALE', value: '100K+ DAU', sub: '30% faster load times' },
            { label: 'LEADERSHIP', value: '4 DEVS LED', sub: 'BOSC Techlabs · Scrum' },
          ].map((card) => (
            <div
              key={card.label}
              className={`rounded-2xl border p-5 ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/80'}`}
            >
              <p className="font-mono text-[10px] tracking-widest opacity-60">{card.label}</p>
              <p className="mt-2 font-display text-2xl font-bold">{card.value}</p>
              <p className="mt-1 text-sm opacity-70">{card.sub}</p>
            </div>
          ))}
        </aside>
      </div>

      <div className="relative mt-16 overflow-hidden border-y py-4" aria-hidden>
        <div className="animate-[marquee_28s_linear_infinite] flex whitespace-nowrap font-mono text-sm tracking-widest opacity-70">
          {[...TECH, ...TECH].map((t, i) => (
            <span key={`${t}-${i}`} className="mx-3">
              {t} <span className="opacity-40">•</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
