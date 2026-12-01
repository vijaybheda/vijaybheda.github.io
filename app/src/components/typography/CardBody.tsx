import type { ReactNode } from 'react'

export function CardBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-body ${className}`}>{children}</p>
}