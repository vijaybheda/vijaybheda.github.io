import { motion } from 'framer-motion'
import { ArrowUpRight, FileText, Menu, Volume2, VolumeX, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LINKS } from '../lib/links'
import { sound } from '../lib/sound'
import { useTheme } from '../lib/theme'
import { Magnetic } from './motion/Magnetic'

const NAV = [
  { id: 'hero', label: 'HOME', href: '#hero' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'story', label: 'STORY', href: '#story' },
  { id: 'engine', label: 'ENGINE', href: '#engine' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'services', label: 'SERVICES', href: '#services' },
  { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
]

export function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('vijay_sound_enabled') !== 'false' : true,
  )
  const { toggleTheme, isDark } = useTheme()

  useEffect(() => {
    sound.setEnabled(soundOn, false)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    sound.setEnabled(next, true)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? isDark
            ? 'border-b border-white/10 bg-[#080808]/75 py-3 backdrop-blur-sm'
            : 'border-b border-black/5 bg-[#f6f6f3]/75 py-3 backdrop-blur-sm'
          : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10">
        <a
          href="#hero"
          onClick={() => sound.playClick()}
          className="group flex cursor-pointer items-center gap-1.5"
        >
          <span
            className={`font-display text-2xl tracking-tight transition-colors ${
              isDark ? 'text-white group-hover:text-neutral-300' : 'text-[#0d0d0d] group-hover:text-neutral-600'
            }`}
          >
            Vijay
            <span className={isDark ? 'text-[#B5FF66]' : 'text-emerald-600'}>.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-xs font-semibold tracking-widest lg:flex">
          {NAV.map((item) => {
            const active = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                onMouseEnter={() => sound.playHover()}
                onClick={() => sound.playClick()}
                className={`nav-link relative flex items-center gap-1.5 py-1 uppercase ${
                  active
                    ? isDark
                      ? 'font-bold text-[#B5FF66]'
                      : 'font-bold text-black'
                    : isDark
                      ? 'text-neutral-400 hover:text-white'
                      : 'text-neutral-600 hover:text-black'
                }`}
              >
                {active && (
                  <span
                    className={`h-1.5 w-1.5 animate-pulse rounded-full ${isDark ? 'bg-[#B5FF66]' : 'bg-black'}`}
                  />
                )}
                <span>{item.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <motion.button
            type="button"
            onClick={() => {
              sound.playClick()
              toggleTheme()
            }}
            onMouseEnter={() => sound.playHover()}
            whileTap={{ scale: 0.94 }}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`relative flex h-[30px] w-[76px] cursor-pointer items-center justify-between rounded-full border px-1.5 select-none transition-all ${
              isDark ? 'border-white/20 bg-neutral-900/90' : 'border-black/15 bg-neutral-200/90 shadow-inner'
            }`}
          >
            <motion.div
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
              className={`absolute top-1 h-5 w-5 rounded-full ${isDark ? 'right-1 bg-[#B5FF66]' : 'left-1 bg-white'}`}
            />
            <span className={`z-10 pl-1.5 font-mono text-[9px] font-bold transition-colors ${isDark ? 'text-neutral-400' : 'opacity-0'}`}>
              LIGHT
            </span>
            <span className={`z-10 pr-1.5 font-mono text-[9px] font-bold transition-colors ${isDark ? 'opacity-0' : 'text-neutral-700'}`}>
              DARK
            </span>
          </motion.button>

          <button
            type="button"
            onClick={toggleSound}
            onMouseEnter={() => sound.playHover()}
            title={soundOn ? 'Disable Sound FX' : 'Enable Sound FX'}
            className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-all ${
              isDark
                ? 'border-white/15 bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white'
                : 'border-black/15 bg-black/5 text-neutral-800 hover:bg-black/10 hover:text-black'
            }`}
          >
            {soundOn ? (
              <>
                <Volume2 className={`h-3.5 w-3.5 ${isDark ? 'text-[#B5FF66]' : 'text-black'}`} />
                <span className={isDark ? 'font-bold text-[#B5FF66]' : 'font-bold text-black'}>SOUND ON</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                <span>SOUND OFF</span>
              </>
            )}
          </button>

          <Magnetic
            as="a"
            href={LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className={`hover-lift hover-fill cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-bold ${
              isDark ? 'border-white/15 bg-white/5 text-neutral-200' : 'border-black/15 bg-black/5 text-neutral-800'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            CV
            <ArrowUpRight className="hover-arrow h-3 w-3" />
          </Magnetic>

          <Magnetic
            as="a"
            href={LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => sound.playClick()}
            className="hover-lift cursor-pointer items-center gap-1.5 rounded-full border border-[#B5FF66] bg-[#B5FF66] px-5 py-2 font-mono text-xs font-bold tracking-wider text-black shadow-[0_0_15px_rgba(181,255,102,0.2)]"
          >
            <span>BOOK A CALL</span>
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </Magnetic>
        </div>

        <button
          type="button"
          className={`rounded-lg border p-2 lg:hidden ${isDark ? 'border-white/20' : 'border-black/20'}`}
          aria-label="Menu"
          onClick={() => {
            sound.playClick()
            setOpen((v) => !v)
          }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className={`border-t px-6 py-4 lg:hidden ${isDark ? 'border-white/10 bg-[#080808]' : 'border-black/5 bg-[#f6f6f3]'}`}>
          <div className="flex flex-col gap-3 font-mono text-xs tracking-widest">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  sound.playClick()
                  setOpen(false)
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href={LINKS.cvPdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                sound.playClick()
                setOpen(false)
              }}
              className="mt-2 inline-flex items-center gap-2 font-bold"
            >
              PDF CV <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
