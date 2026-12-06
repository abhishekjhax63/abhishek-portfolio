import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  /** stronger, more opaque variant for legibility-critical content */
  strong?: boolean
  as?: 'div' | 'article' | 'section' | 'aside'
}

/**
 * Reserved for meaningful interactive surfaces only
 * (never applied to the whole layout).
 */
export function GlassPanel({ children, className, strong, as = 'div' }: GlassPanelProps) {
  const Tag = as
  return (
    <Tag
      className={cn(
        strong ? 'glass-strong' : 'glass',
        'edge-light relative rounded-3xl',
        className,
      )}
    >
      {children}
    </Tag>
  )
}
