import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  FEATURED_COUNT,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  projectImages,
  type Project,
} from '../../data/projects'
import { LINKS } from '../../lib/links'
import { useLenisScroll } from '../../lib/lenis'
import { easeOut } from '../../lib/motion'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { MarqueeBand } from '../motion/MarqueeBand'
import { ScreenshotCarousel } from '../projects/ScreenshotCarousel'
import { ScrollIndicator } from '../projects/ScrollIndicator'
import { SectionKicker } from '../typography/SectionKicker'
import { SectionTitle } from '../typography/SectionTitle'

const RELEASE_VH = 0.35
const RUNWAY_VH = FEATURED_COUNT + RELEASE_VH

export function Projects() {
  const { isDark } = useTheme()
  const reduced = useReducedMotion() ?? false
  const { scrollTo } = useLenisScroll()
  const runwayRef = useRef<HTMLDivElement>(null)
  const [manualIndex, setManualIndex] = useState(0)

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end'],
  })

  const scrollIndex = useTransform(scrollYProgress, (p) => {
    const steps = FEATURED_COUNT
    const idx = Math.floor(p * steps)
    return Math.min(Math.max(idx, 0), steps - 1)
  })

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (reduced) return
    return scrollIndex.on('change', (v) => {
      setActiveIndex((prev) => {
        if (prev !== v) sound.playScrollTick(v > prev ? 1 : -1)
        return v
      })
    })
  }, [scrollIndex, reduced])

  const scrollToProject = useCallback(
    (index: number) => {
      sound.playClick()
      if (reduced) {
        setManualIndex(index)
        setActiveIndex(index)
        return
      }
      const el = runwayRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const start = window.scrollY + rect.top
      const segment = (el.offsetHeight - window.innerHeight) / FEATURED_COUNT
      scrollTo(start + segment * index + 1, { duration: 0.9 })
    },
    [reduced, scrollTo],
  )

  const displayIndex = reduced ? manualIndex : activeIndex
  const displayProject = FEATURED_PROJECTS[displayIndex] ?? FEATURED_PROJECTS[0]
  const displayImages = useMemo(() => projectImages(displayProject), [displayProject])
  const hasImages = displayImages.length > 0

  if (reduced) {
    return (
      <ProjectsReduced
        isDark={isDark}
        activeIndex={manualIndex}
        onSelect={setManualIndex}
        displayProject={displayProject}
        displayImages={displayImages}
      />
    )
  }

  return (
    <section id="projects" className={`border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <motion.div ref={runwayRef} style={{ height: `${RUNWAY_VH * 100}svh` }} className="relative">
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-5 pt-20 pb-6 sm:px-10 sm:pt-24 sm:pb-10">
          <MarqueeBand className="pointer-events-none absolute left-0 right-0 top-16 opacity-20 sm:top-20 sm:opacity-30" speed={40}>
            <span className="mx-4">FLUTTER · BLE · NFC · METHODCHANNEL · CI/CD · SOCKETS · </span>
          </MarqueeBand>

          <motion.div
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1 origin-left ${isDark ? 'bg-[#B5FF66]/40' : 'bg-emerald-600/30'}`}
            style={{ scaleX: scrollYProgress }}
          />

          <div className="relative z-10 flex shrink-0 flex-wrap items-end justify-between gap-2">
            <div className="min-w-0 flex-1">
              <SectionKicker>Selected builds · 35+ shipped apps</SectionKicker>
              <SectionTitle className="mt-2 text-3xl sm:mt-4 sm:text-5xl">Featured work.</SectionTitle>
              <p className={`text-body mt-2 hidden max-w-xl sm:mt-3 md:block ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                Featured builds with real app screenshots — including FocusTide, my own product on Indus Appstore.
              </p>
              <ProjectsPrivacyNote isDark={isDark} className="mt-2 hidden max-w-xl md:block" />
            </div>
            <p className="shrink-0 font-mono text-[11px] tracking-widest opacity-60">
              {String(displayIndex + 1).padStart(2, '0')} / {String(FEATURED_COUNT).padStart(2, '0')} · SCROLL
            </p>
          </div>

          <div className="relative z-10 mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain sm:mt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={displayProject.id}
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                transition={{ duration: 0.45, ease: easeOut }}
                className={`grid gap-4 sm:gap-8 lg:h-full lg:items-center ${
                  hasImages ? 'lg:grid-cols-[1.1fr_1fr]' : 'lg:grid-cols-1'
                }`}
              >
                {/* Details first on mobile so copy is never buried under phones */}
                <motion.div
                  initial={false}
                  className={`order-1 rounded-2xl border p-4 sm:p-6 lg:order-2 lg:p-8 ${
                    isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/80'
                  }`}
                >
                  <p className="text-kicker !text-[10px] !normal-case">{displayProject.kicker}</p>
                  <h3 className="text-card-title mt-2 text-2xl sm:mt-3 sm:text-3xl">{displayProject.heading}</h3>
                  <p className={`text-body mt-3 text-sm sm:mt-4 sm:text-base ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
                    {displayProject.body}
                  </p>
                  {displayProject.engineering && displayProject.engineering.length > 0 && (
                    <ul className="mt-4 hidden space-y-2 border-l-2 border-[#B5FF66]/60 pl-4 sm:mt-5 sm:block">
                      {displayProject.engineering.map((line) => (
                        <li key={line} className={`text-body text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-600'}`}>
                          {line}
                        </li>
                      ))}
                    </ul>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                    {displayProject.tech.map((t) => (
                      <li
                        key={t}
                        className={`rounded-full px-3 py-1 font-mono text-[10px] ${isDark ? 'bg-white/10' : 'bg-black/5'}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  {displayProject.href ? (
                    <a
                      href={displayProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      onClick={() => sound.playClick()}
                      className={`mt-4 inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wide underline decoration-[#B5FF66] underline-offset-4 sm:mt-6 ${
                        isDark ? 'text-[#B5FF66]' : 'text-emerald-700'
                      }`}
                    >
                      {displayProject.linkLabel ?? 'VIEW PRODUCT'} ↗
                    </a>
                  ) : (
                    <ProjectsPrivacyNote isDark={isDark} className="mt-4 sm:mt-6" compact />
                  )}
                </motion.div>

                {hasImages && (
                  <div className="order-2 lg:order-1">
                    <ScreenshotCarousel
                      images={displayImages}
                      alt={displayProject.heading}
                      caption={displayProject.imageCaption}
                      isDark={isDark}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="relative z-10 mt-3 shrink-0 sm:mt-6">
            <ScrollIndicator
              count={FEATURED_COUNT}
              active={displayIndex}
              onSelect={scrollToProject}
              isDark={isDark}
            />
          </div>
        </div>
      </motion.div>

      <MoreProjectsIndex isDark={isDark} />
    </section>
  )
}

function ProjectsReduced({
  isDark,
  activeIndex,
  onSelect,
  displayProject,
  displayImages,
}: {
  isDark: boolean
  activeIndex: number
  onSelect: (i: number) => void
  displayProject: (typeof FEATURED_PROJECTS)[0]
  displayImages: string[]
}) {
  const hasImages = displayImages.length > 0
  return (
    <section id="projects" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <SectionKicker>Selected builds</SectionKicker>
      <SectionTitle className="mt-4 text-4xl sm:text-5xl">Featured work.</SectionTitle>
      <ProjectsPrivacyNote isDark={isDark} className="mt-4 max-w-2xl" />
      <div className="mt-6">
        <ScrollIndicator count={FEATURED_COUNT} active={activeIndex} onSelect={onSelect} isDark={isDark} />
      </div>
      <div className={`mt-10 grid gap-8 ${hasImages ? 'lg:grid-cols-2' : ''}`}>
        {hasImages && (
          <ScreenshotCarousel images={displayImages} alt={displayProject.heading} isDark={isDark} />
        )}
        <motion.div className={`rounded-2xl border p-6 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
          <h3 className="text-card-title">{displayProject.heading}</h3>
          <p className="text-body mt-3">{displayProject.body}</p>
        </motion.div>
      </div>
      <MoreProjectsIndex isDark={isDark} />
    </section>
  )
}

function ProjectsPrivacyNote({
  isDark,
  className = '',
  compact = false,
}: {
  isDark: boolean
  className?: string
  compact?: boolean
}) {
  const book = (
    <a
      href={LINKS.calendly}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => sound.playHover()}
      onClick={() => sound.playClick()}
      className={`font-semibold underline decoration-[#B5FF66] underline-offset-4 transition hover:opacity-80 ${
        isDark ? 'text-[#B5FF66]' : 'text-emerald-700'
      }`}
    >
      book a meeting
    </a>
  )

  if (compact) {
    return (
      <p className={`text-body text-xs ${isDark ? 'text-neutral-500' : 'text-neutral-500'} ${className}`}>
        Want more detail? {book} — I share proof of experience on the call.
      </p>
    )
  }

  return (
    <p className={`text-body text-sm leading-relaxed ${isDark ? 'text-neutral-400' : 'text-neutral-600'} ${className}`}>
      These builds come from service-based client work, so I list them by{' '}
      <strong className={isDark ? 'text-neutral-200' : 'text-neutral-800'}>sector and outcomes</strong> only.
      For more details, {book} and ask questions — proof of experience and development can be shared during the call.
    </p>
  )
}

function MoreProjectsIndex({ isDark }: { isDark: boolean }) {
  if (MORE_PROJECTS.length === 0) return null
  return (
    <div className={`border-t px-6 py-16 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <SectionKicker>More builds</SectionKicker>
      <SectionTitle className="mt-3 text-2xl sm:text-3xl">Also shipped.</SectionTitle>
      <ProjectsPrivacyNote isDark={isDark} className="mt-4 max-w-2xl" />
      <p className={`mt-2 font-mono text-[10px] tracking-widest opacity-50 ${isDark ? 'text-neutral-400' : ''}`}>
        HOVER OR TAP A CARD FOR DETAILS
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MORE_PROJECTS.map((item) => (
          <li key={item.id}>
            <MoreProjectCard item={item} isDark={isDark} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function MoreProjectCard({ item, isDark }: { item: Project; isDark: boolean }) {
  const [open, setOpen] = useState(false)
  const shots = projectImages(item).slice(0, 4)

  return (
    <div
      className={`group relative rounded-xl border transition ${
        isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/70'
      } ${open ? 'z-10' : ''}`}
      onMouseEnter={() => {
        sound.playHover()
        setOpen(true)
      }}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          sound.playClick()
          // Hover devices use mouseenter/leave; touch toggles.
          if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) return
          setOpen((v) => !v)
        }}
        className="hover-lift w-full rounded-xl p-4 text-left"
      >
        <span className="font-mono text-[10px] opacity-50">{item.kicker.split('·')[0]}</span>
        <span className="text-card-title mt-1 block text-base">{item.heading}</span>
        <span className="text-body mt-1 block text-xs opacity-70">
          {item.tech.slice(0, 4).join(' · ')}
        </span>
        {shots.length > 0 && (
          <span className="mt-3 flex gap-1.5">
            {shots.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                className="h-14 w-8 rounded-[2px] object-cover object-top"
              />
            ))}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease: easeOut }}
            className={`absolute left-0 right-0 top-full z-20 mt-1 rounded-xl border p-4 shadow-lg ${
              isDark ? 'border-white/15 bg-neutral-950' : 'border-black/10 bg-white'
            }`}
          >
            <p className={`text-body text-sm ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
              {item.body}
            </p>
            {item.engineering && item.engineering.length > 0 && (
              <ul className="mt-3 space-y-1.5 border-l-2 border-[#B5FF66]/60 pl-3">
                {item.engineering.map((line) => (
                  <li key={line} className={`text-body text-xs ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {line}
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <li
                  key={t}
                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] ${isDark ? 'bg-white/10' : 'bg-black/5'}`}
                >
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
