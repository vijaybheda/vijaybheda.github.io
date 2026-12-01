import { useTheme } from '../../lib/theme'

const STEPS = [
  {
    kicker: '01 / A CLEAR DIRECTION',
    title: 'IMAGINE.',
    body: 'Start with the product problem — users, devices, offline constraints — and the mobile surface that has to feel native on both platforms.',
  },
  {
    kicker: '02 / THOUGHTFULLY BUILT',
    title: 'ENGINEER.',
    body: 'Flutter architecture, MethodChannel hardware bridges, offline sync, and multi-flavour pipelines that keep teams shipping.',
  },
  {
    kicker: '03 / SOMETHING REAL',
    title: 'LAUNCH.',
    body: 'Ship to real users and real stores — 35+ apps, 100k+ DAU products, and mentoring that sticks after release.',
  },
]

export function Story() {
  const { isDark } = useTheme()

  return (
    <section id="story" className={`border-t px-6 py-24 sm:px-10 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
      <p className="font-mono text-[11px] tracking-widest text-neutral-500">FROM IDEA TO SOMETHING REAL</p>
      <h2 className="mt-4 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">
        Imagine, engineer, launch.
      </h2>
      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {STEPS.map((step) => (
          <article key={step.title} className={`rounded-2xl border p-6 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-black/10 bg-white/60'}`}>
            <p className="font-mono text-[10px] tracking-widest opacity-60">{step.kicker}</p>
            <h3 className="mt-4 font-display text-2xl font-bold">{step.title}</h3>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>{step.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
