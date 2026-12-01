import { ArrowUpRight, FileText } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { LINKS } from '../../lib/links'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'
import { Magnetic } from '../motion/Magnetic'
import { Reveal } from '../motion/Reveal'

export function Contact() {
  const { isDark } = useTheme()
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

  const copyEmail = async () => {
    sound.playClick()
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setCopied(true)
      sound.playSuccess()
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    sound.playSuccess()
    setStatus('Opening your mail client…')
    window.location.href = `mailto:${LINKS.email}?subject=${subject}&body=${body}`
  }

  const linkClass = `hover-row group inline-flex w-fit items-center gap-2 ${
    isDark ? 'hover:text-[#B5FF66]' : 'hover:text-emerald-700'
  }`

  return (
    <section id="contact" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">06 // INITIATE TRANSMISSION · [ RESPONSE SLA: &lt; 24 HOURS ]</p>
      <Reveal as="h2" delay={0.05} className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
        Let&apos;s build something real.
      </Reveal>
      <p className={`mt-4 max-w-2xl ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
        Need a Senior Software Engineer for Flutter/native mobile, hardware bridges, or a team that has to ship? Let&apos;s talk.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-3 font-mono text-sm">
          <a
            href={LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className={`${linkClass} font-bold`}
          >
            <FileText className="h-3.5 w-3.5" />
            PDF CV
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </a>
          <a
            href={LINKS.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className={linkClass}
          >
            LINKEDIN
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </a>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className={linkClass}
          >
            GITHUB
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </a>
          <a
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className={linkClass}
          >
            WHATSAPP {LINKS.whatsappLabel}
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </a>
          <a
            href={LINKS.calendly}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className={`${linkClass} font-bold`}
          >
            BOOK A CALL
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onMouseEnter={() => sound.playHover()}
            onClick={copyEmail}
            className="hover-row w-fit text-left font-bold"
            aria-label="Copy email address to clipboard"
          >
            {copied ? 'COPIED ✓' : 'COPY EMAIL'}
          </button>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <label className="grid gap-2 font-mono text-[11px] tracking-widest">
            YOUR NAME / ORGANIZATION:
            <input
              name="name"
              required
              placeholder="Alex Rivera"
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none transition focus:border-[#B5FF66] ${
                isDark ? 'border-white/15 bg-white/5' : 'border-black/15 bg-white'
              }`}
            />
          </label>
          <label className="grid gap-2 font-mono text-[11px] tracking-widest">
            YOUR EMAIL:
            <input
              name="email"
              type="email"
              required
              placeholder="alex@company.com"
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none transition focus:border-[#B5FF66] ${
                isDark ? 'border-white/15 bg-white/5' : 'border-black/15 bg-white'
              }`}
            />
          </label>
          <label className="grid gap-2 font-mono text-[11px] tracking-widest">
            MESSAGE / PROJECT SCOPE:
            <textarea
              name="message"
              required
              rows={5}
              placeholder="We need a senior Flutter / native mobile engineer for…"
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none transition focus:border-[#B5FF66] ${
                isDark ? 'border-white/15 bg-white/5' : 'border-black/15 bg-white'
              }`}
            />
          </label>
          <Magnetic
            as="button"
            type="submit"
            className="hover-lift w-fit items-center gap-2 rounded-full border border-[#B5FF66] bg-[#B5FF66] px-6 py-3 font-mono text-xs font-bold tracking-wider text-black"
          >
            SEND TRANSMISSION
            <ArrowUpRight className="hover-arrow h-3.5 w-3.5" />
          </Magnetic>
          {status && <p className="font-mono text-xs opacity-70">{status}</p>}
        </form>
      </div>
    </section>
  )
}