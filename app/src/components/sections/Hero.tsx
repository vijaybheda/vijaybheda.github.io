import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, FileText } from 'lucide-react'
import { LINKS } from '../../lib/links'
import { CountUp } from '../motion/CountUp'
import { LineReveal } from '../motion/LineReveal'
import { Magnetic } from '../motion/Magnetic'
import { RotatingWord } from '../motion/RotatingWord'
import { sound } from '../../lib/sound'
import { easeOut, revealTransition } from '../../lib/motion'
import { useTheme } from '../../lib/theme'

const STAGGER = 0.12

type Props = {
  introDone: boolean
}

export function Hero({ introDone }: Props) {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false
  const animateIn = introDone || reduced

  return (
    <section id="hero" className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-24 pt-28 sm:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(ellipse at 20% 10%, rgba(181,255,102,0.08), transparent 40%), radial-gradient(ellipse at 80% 40%, rgba(181,255,102,0.12), transparent 45%)'
            : 'radial-gradient(ellipse at 15% 0%, rgba(5,150,105,0.12), transparent 35%), radial-gradient(ellipse at 85% 35%, rgba(181,255,102,0.22), transparent 40%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
        <div>
          <p className="relative font-mono text-[11px] tracking-widest text-neutral-500">
            <LineReveal delay={STAGGER * 0} active={animateIn}>
              [ AVAILABLE FOR FULL-TIME &amp; CONTRACT ROLES ]
            </LineReveal>
          </p>
          <p className={`relative mt-2 font-mono text-[11px] tracking-widest ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            <LineReveal delay={STAGGER * 1} active={animateIn}>
              [ FLUTTER • NATIVE ANDROID/IOS • BLE/NFC • BLOC • CI/CD ]
            </LineReveal>
          </p>

          <h1 className="relative mt-8 font-display text-[clamp(2.4rem,9vw,5.75rem)] leading-[0.92] tracking-tight">
            <LineReveal delay={STAGGER * 2} active={animateIn}>
              Vijay builds
            </LineReveal>
            <LineReveal delay={STAGGER * 3} active={animateIn}>
              <RotatingWord
                paused={!animateIn}
                className={isDark ? 'text-[#B5FF66]' : 'text-emerald-600'}
              />{' '}
              mobile apps.
            </LineReveal>
          </h1>

          <motion.div
            className="relative mt-8 flex flex-wrap items-center gap-4"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ ...revealTransition, delay: STAGGER * 5 }}
          >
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
              {['Senior Software Engineer', 'Flutter & Native', 'Hardware / IoT'].map((label, i) => (
                <motion.li
                  key={label}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.7, ease: easeOut, delay: STAGGER * 5 + 0.08 * i }}
                  className={`rounded-full px-3 py-1.5 font-mono text-[10px] tracking-wide ${
                    isDark ? 'bg-white/5 text-neutral-300' : 'bg-black/5 text-neutral-700'
                  }`}
                >
                  {label}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.p
            className={`relative mt-8 max-w-xl text-base leading-relaxed sm:text-lg ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ ...revealTransition, delay: STAGGER * 6 }}
          >
            Senior Software Engineer focused on user-centred mobile products — 7+ years, 35+ shipped apps.
            Flutter architecture, native Kotlin/Swift bridges, and hardware work (BLE, NFC, printers, PDAs) when no SDK exists to lean on.
          </motion.p>

          <motion.ul
            className="relative mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ ...revealTransition, delay: STAGGER * 7 }}
          >
            {[
              { n: 7, suffix: '+', label: 'Years in mobile development.' },
              { n: 35, suffix: '+', label: 'Production apps contributed to.' },
              { n: 100, suffix: 'K+', label: 'Peak DAU on a news product.' },
            ].map((stat) => (
              <li key={stat.label}>
                <p className="font-display text-3xl tracking-tight sm:text-4xl">
                  <CountUp value={stat.n} suffix={stat.suffix} />
                </p>
                <p className={`mt-1 max-w-[18ch] text-sm leading-snug ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                  {stat.label}
                </p>
              </li>
            ))}
          </motion.ul>

          <motion.div
            className="relative mt-10 flex flex-wrap items-center gap-4 font-mono text-xs tracking-widest"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ ...revealTransition, delay: STAGGER * 8 }}
          >
            <Magnetic
              as="a"
              href="#projects"
              onClick={() => sound.playClick()}
              className={`hover-lift hover-fill items-center gap-2 rounded-full border px-5 py-2.5 font-bold ${
                isDark ? 'border-white/20 bg-white/5 text-white' : 'border-black/20 bg-white text-black'
              }`}
            >
              SELECTED WORK
              <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
            </Magnetic>
            <Magnetic
              as="a"
              href={LINKS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sound.playClick()}
              className="hover-lift items-center gap-2 rounded-full border border-[#B5FF66] bg-[#B5FF66] px-5 py-2.5 font-bold text-black shadow-[0_0_18px_rgba(181,255,102,0.22)]"
            >
              <FileText className="h-3.5 w-3.5" />
              PDF CV
              <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
            </Magnetic>
            <a
              href="#about"
              onMouseEnter={() => sound.playHover()}
              onClick={() => sound.playClick()}
              className={`hover-row ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}
            >
              [ SCROLL TO EXPLORE ]
            </a>
          </motion.div>

          <motion.p
            className="relative mt-12 font-mono text-[11px] tracking-widest text-neutral-500"
            initial={reduced ? false : { opacity: 0 }}
            animate={animateIn ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: STAGGER * 9 }}
          >
            [ GANDHINAGAR, GUJARAT, INDIA ]
          </motion.p>
        </div>

        <motion.div
          className="relative mx-auto flex w-full max-w-md items-end justify-center lg:max-w-none lg:justify-end"
          initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
          animate={animateIn ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.96 }}
          transition={{ ...revealTransition, delay: STAGGER * 4, duration: 1.1 }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[8%] left-1/2 h-[55%] w-[78%] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(181,255,102,0.28) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(181,255,102,0.45) 0%, transparent 70%)',
            }}
          />
          <img
            src="/vijay-portrait.png"
            alt="Vijay Bheda — Senior Software Engineer"
            width={798}
            height={874}
            className="relative z-10 h-auto w-full max-w-[min(100%,420px)] object-contain object-bottom select-none lg:max-w-[min(100%,520px)]"
            draggable={false}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16"
            style={{
              background: isDark
                ? 'linear-gradient(to top, #080808, transparent)'
                : 'linear-gradient(to top, #f6f6f3, transparent)',
            }}
          />
        </motion.div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-8 right-6 hidden items-center gap-2 font-mono text-[10px] tracking-widest text-neutral-500 sm:flex lg:right-10"
        initial={reduced ? false : { opacity: 0 }}
        animate={animateIn ? { opacity: 0.7 } : { opacity: 0 }}
        transition={{ delay: STAGGER * 10, duration: 1 }}
      >
        <span className="relative h-8 w-px overflow-hidden bg-neutral-500/40">
          <span className="absolute inset-x-0 top-0 h-1/2 w-full animate-[scrollCue_1.8s_ease-in-out_infinite] bg-neutral-500" />
        </span>
        SCROLL
      </motion.div>
    </section>
  )
}