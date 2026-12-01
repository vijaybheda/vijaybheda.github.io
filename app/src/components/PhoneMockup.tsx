type PhoneMockupProps = {
  src?: string
  alt: string
  caption?: string
  isDark?: boolean
}

export function PhoneMockup({ src, alt, caption, isDark = false }: PhoneMockupProps) {
  if (!src) {
    return (
      <div
        className={`flex aspect-[9/19] w-full max-w-[220px] items-center justify-center rounded-[2rem] border border-dashed text-center font-mono text-[10px] tracking-widest opacity-50 ${
          isDark ? 'border-white/20' : 'border-black/20'
        }`}
      >
        SCREEN
        <br />
        COMING SOON
      </div>
    )
  }

  return (
    <figure className="mx-auto w-full max-w-[220px]">
      <div
        className={`relative overflow-hidden rounded-[2rem] border p-2 shadow-2xl ${
          isDark ? 'border-white/15 bg-black' : 'border-black/10 bg-[#111]'
        }`}
      >
        <div className="absolute left-1/2 top-3 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/50" />
        <img
          src={src}
          alt={alt}
          className="aspect-[9/19] w-full rounded-[1.5rem] object-cover"
          loading="lazy"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-[10px] tracking-widest opacity-60">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
