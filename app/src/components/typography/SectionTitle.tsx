import type { ReactNode } from 'react'

export function SectionTitle({
  children,
  className = '',
  as: Tag = 'h2',
}: {
  children: ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return <Tag className={`text-display ${className}`}>{children}</Tag>
}