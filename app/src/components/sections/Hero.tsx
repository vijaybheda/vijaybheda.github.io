import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'

export function Hero() {
  const { isDark } = useTheme()

  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center px-6 pb-24 pt-28 sm:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(ellipse at 20% 10%, rgba(197,255,0,0.08), transparent 40%), radial-gradient(ellipse at 80% 60%, rgba(16,185,129,0.08), transparent 45%)'
            : 'radial-gradient(ellipse at 15% 0%, rgba(5,150,105,0.12), transparent 35%), radial-gradient(ellipse at 85% 70%, rgba(197,255,0,0.18), transparent 40%)',
        }}
      />

      <p className="relative font-mono text-[11px] tracking-widest text-neutral-500">
        [ AVAILABLE FOR FULL-TIME &amp; CONTRACT ROLES ]
      </p>
      <p className={`relative mt-2 font-mono text-[11px] tracking-widest ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
        [ FLUTTER • NATIVE ANDROID/IOS • BLE/NFC • BLOC • CI/CD ]
      </p>

      <h1 className="relative mt-8 font-display text-[clamp(2.8rem,11vw,6.75rem)] leading-[0.95] tracking-tight">
        <span className="block">Explore my</span>
        <span className="block italic">portfolio.</span>
      </h1>

      <div className="relative mt-8 flex flex-wrap items-center gap-4">
        <div
          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 ${
            isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/90'
          }`}
        >
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
          <div className="font-mono text-[11px] leading-tight">
            <strong className="block tracking-wide">VIJAY BHEDA</strong>
            <span className="opacity-60">ONLINE</span>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {['Senior Software Engineer', 'Flutter & Native', 'Hardware / IoT'].map((label) => (
            <li
              key={label}
              className={`rounded-full px-3 py-1.5 font-mono text-[10px] tracking-wide ${
                isDark ? 'bg-white/5 text-neutral-300' : 'bg-black/5 text-neutral-700'
              }`}
            >
              {label}
            </li>
          ))}
        </ul>
      </div>

      <p className={`relative mt-8 max-w-2xl text-base leading-relaxed sm:text-lg ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
        Senior Software Engineer focused on impactful, user-centred mobile apps — 7+ years, 35+ shipped products.
        Flutter architecture, native Kotlin/Swift bridges, and hardware work (BLE, NFC, printers, PDAs) when no SDK exists to lean on.
      </p>

      <div className="relative mt-10 flex flex-wrap gap-6 font-mono text-xs tracking-widest">
        <a href="#projects" onClick={() => sound.playClick()} className={isDark ? 'text-neutral-400' : 'text-neutral-600'}>
          [ SELECTED WORK ]
        </a>
        <a href="#about" onClick={() => sound.playClick()} className={`font-bold ${isDark ? 'text-white' : 'text-black'}`}>
          [ SCROLL TO EXPLORE ]
        </a>
      </div>

      <p className="relative mt-16 font-mono text-[11px] tracking-widest text-neutral-500">
        [ GANDHINAGAR, GUJARAT, INDIA ]
      </p>
    </section>
  )
}
