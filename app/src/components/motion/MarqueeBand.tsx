import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  speed?: number
  /** `sm` = text-sm; `xl` ≈ 10× for background marquees */
  size?: 'sm' | 'xl'
}

export function MarqueeBand({ children, className = '', speed = 32, size = 'sm' }: Props) {
  const type =
    size === 'xl'
      ? 'font-mono text-[clamp(4.5rem,8.75rem,10rem)] leading-none tracking-[0.08em] opacity-40'
      : 'font-mono text-sm tracking-widest opacity-40'

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <div className={`flex w-max whitespace-nowrap ${type}`} style={{ animation: `marquee ${speed}s linear infinite` }}>
        {children}
        {children}
      </div>
    </div>
  )
}