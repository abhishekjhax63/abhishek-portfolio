import { useEffect, useState, type ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Accent = 'ice' | 'gold' | 'platinum'
type Tag = 'div' | 'article' | 'section' | 'aside' | 'li'

const accentGlow: Record<Accent, string> = {
  ice: 'shadow-[0_0_62px_-30px_rgba(119,191,255,0.44)]',
  gold: 'shadow-[0_0_62px_-30px_rgba(203,181,139,0.42)]',
  platinum: 'shadow-[0_0_62px_-30px_rgba(199,205,212,0.38)]',
}

interface PremiumGlassBannerProps {
  children: ReactNode
  className?: string
  /** extra classes for the inner glass surface (e.g. padding) */
  surfaceClassName?: string
  as?: Tag
  /** subtle idle floating animation */
  float?: boolean
  /** animated light sweep across the surface */
  sheen?: boolean
  accent?: Accent
}

/**
 * UNIVERSAL PREMIUM GLASS BANNER
 * The single, shared banner/plate design used across the whole site:
 * metallic silver edge, animated shine, glass surface, layered depth.
 * Mirrors the hero identity card so every plate belongs to one family.
 */
export function PremiumGlassBanner({
  children,
  className,
  surfaceClassName,
  as = 'div',
  float = false,
  sheen = true,
  accent = 'ice',
}: PremiumGlassBannerProps) {
  const [node, setNode] = useState<HTMLElement | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!node) return
    // Stays subscribed so the metallic-edge + sheen sweeps run ONLY while the
    // plate is on screen (saves paint work on long, banner-heavy pages).
    const observer = new IntersectionObserver(
      ([entry]) => {
        setActive(entry.isIntersecting)
        if (entry.isIntersecting) setRevealed(true)
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  const shellClass = cn(
    'premium-banner-shell',
    float && 'premium-banner-float',
    accentGlow[accent],
    className,
  )
  const revealAttr = revealed ? 'true' : 'false'
  const activeAttr = active ? 'true' : 'false'

  const surface = (
    <div
      data-revealed={revealAttr}
      data-active={activeAttr}
      className={cn('premium-banner-surface', sheen && 'premium-banner-sheen', surfaceClassName)}
    >
      <span aria-hidden data-revealed={revealAttr} className="premium-banner-spot" />
      {children}
    </div>
  )

  const shared = {
    ref: setNode,
    'data-revealed': revealAttr,
    'data-active': activeAttr,
    className: shellClass,
  } as const

  if (as === 'article') return <article {...shared}>{surface}</article>
  if (as === 'section') return <section {...shared}>{surface}</section>
  if (as === 'aside') return <aside {...shared}>{surface}</aside>
  if (as === 'li') return <li {...shared}>{surface}</li>
  return <div {...shared}>{surface}</div>
}
