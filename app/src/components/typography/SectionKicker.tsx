import type { ReactNode } from 'react'

export function SectionKicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-kicker ${className}`}>{children}</p>
}