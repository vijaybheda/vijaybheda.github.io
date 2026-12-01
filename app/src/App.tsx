import { useEffect, useState } from 'react'
import { Intro } from './components/Intro'
import { Navbar } from './components/Navbar'
import { SmoothScroll } from './components/SmoothScroll'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Engine } from './components/sections/Engine'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Services } from './components/sections/Services'
import { Story } from './components/sections/Story'
import { ThemeProvider, useTheme } from './lib/theme'

const SECTION_IDS = ['hero', 'about', 'story', 'engine', 'projects', 'services', 'experience', 'contact']

function Portfolio() {
  const [ready, setReady] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { isDark } = useTheme()

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id)
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
      )
      observer.observe(el)
      observers.push(observer)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [ready])

  return (
    <SmoothScroll>
      {!ready && <Intro onComplete={() => setReady(true)} />}
      <Navbar activeSection={activeSection} />
      <main className={isDark ? 'bg-[#080808] text-white' : 'bg-[#f6f6f3] text-[#0d0d0d]'}>
        <Hero introDone={ready} />
        <About />
        <Story />
        <Engine />
        <Projects />
        <Services />
        <Experience />
        <Contact />
      </main>
      <footer
        className={`flex flex-wrap items-center justify-between gap-4 border-t px-6 py-8 font-mono text-xs sm:px-10 ${
          isDark ? 'border-white/10 text-neutral-400' : 'border-black/10 text-neutral-600'
        }`}
      >
        <p>© {new Date().getFullYear()} Vijay Bheda. Built for craft, not clutter.</p>
        <a href="#hero">BACK TO TOP ↑</a>
      </footer>
    </SmoothScroll>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Portfolio />
    </ThemeProvider>
  )
}
