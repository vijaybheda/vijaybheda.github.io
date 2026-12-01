import type { ReactNode } from 'react'

export function CardTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-card-title ${className}`}>{children}</h3>
}