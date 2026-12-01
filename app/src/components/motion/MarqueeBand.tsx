import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  speed?: number
}

export function MarqueeBand({ children, className = '', speed = 32 }: Props) {
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      <div
        className="flex w-max whitespace-nowrap font-mono text-sm tracking-widest opacity-40"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}