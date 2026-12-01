import { useState, type FormEvent } from 'react'
import { sound } from '../../lib/sound'
import { useTheme } from '../../lib/theme'

const EMAIL = 'bhedavijay489@gmail.com'
const PHONE = '+91 75672 73674'
const PHONE_TEL = '+917567273674'

export function Contact() {
  const { isDark } = useTheme()
  const [copied, setCopied] = useState(false)
  const [status, setStatus] = useState('')

  const copyEmail = async () => {
    sound.playClick()
    try {
      await navigator.clipboard.writeText(EMAIL)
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
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">06 // INITIATE TRANSMISSION · [ RESPONSE SLA: &lt; 24 HOURS ]</p>
      <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">Let&apos;s build something real.</h2>
      <p className={`mt-4 max-w-2xl ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
        Need a Senior Software Engineer for Flutter/native mobile, hardware bridges, or a team that has to ship? Let&apos;s talk.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col gap-3 font-mono text-sm">
          <a href="https://linkedin.com/in/vijaybheda" target="_blank" rel="noopener noreferrer" onClick={() => sound.playClick()}>
            LINKEDIN ↗
          </a>
          <a href="https://github.com/vijaybheda" target="_blank" rel="noopener noreferrer" onClick={() => sound.playClick()}>
            GITHUB ↗
          </a>
          <a href={`tel:${PHONE_TEL}`} onClick={() => sound.playClick()}>
            {PHONE}
          </a>
          <button type="button" onClick={copyEmail} className="w-fit text-left font-bold">
            {copied ? 'COPIED ✓' : 'COPY EMAIL'}
          </button>
          <p className="text-xs opacity-50">Dispatches to {EMAIL}</p>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <label className="grid gap-2 font-mono text-[11px] tracking-widest">
            YOUR NAME / ORGANIZATION:
            <input
              name="name"
              required
              placeholder="Alex Rivera"
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none focus:border-[#c5ff00] ${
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
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none focus:border-[#c5ff00] ${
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
              className={`rounded-xl border px-4 py-3 font-sans text-sm outline-none focus:border-[#c5ff00] ${
                isDark ? 'border-white/15 bg-white/5' : 'border-black/15 bg-white'
              }`}
            />
          </label>
          <button
            type="submit"
            className="w-fit rounded-full border border-[#c5ff00] bg-[#c5ff00] px-6 py-3 font-mono text-xs font-bold tracking-wider text-black"
          >
            SEND TRANSMISSION
          </button>
          {status && <p className="font-mono text-xs opacity-70">{status}</p>}
        </form>
      </div>
    </section>
  )
}
