type Props = {
  count: number
  active: number
  onSelect?: (index: number) => void
  size?: 'sm' | 'md'
  isDark?: boolean
}

export function ScrollIndicator({ count, active, onSelect, size = 'md', isDark = false }: Props) {
  const dot = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2'
  const pill = size === 'sm' ? 'h-1.5 w-6' : 'h-2 w-8'
  const activeColor = isDark ? 'bg-[#c5ff00]' : 'bg-emerald-600'
  const idleColor = isDark ? 'bg-white/25' : 'bg-black/20'

  return (
    <div className="flex items-center justify-center gap-2" role="tablist" aria-label="Carousel position">
      {Array.from({ length: count }, (_, i) => {
        const on = i === active
        const Wrapper = onSelect ? 'button' : 'span'
        return (
          <Wrapper
            key={i}
            type={onSelect ? 'button' : undefined}
            role="tab"
            aria-selected={on}
            aria-label={`Slide ${i + 1} of ${count}`}
            onClick={() => onSelect?.(i)}
            className={`rounded-full transition-all duration-300 ${on ? `${pill} ${activeColor}` : `${dot} ${idleColor} ${onSelect ? 'hover:opacity-80' : ''}`}`}
          />
        )
      })}
    </div>
  )
}