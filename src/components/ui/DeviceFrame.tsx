import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Accent = 'ice' | 'gold' | 'platinum'

const accentGlow: Record<Accent, string> = {
  ice: 'shadow-[0_60px_140px_-50px_rgba(119,191,255,0.55)]',
  gold: 'shadow-[0_60px_140px_-50px_rgba(203,181,139,0.5)]',
  platinum: 'shadow-[0_60px_140px_-50px_rgba(199,205,212,0.4)]',
}

const accentText: Record<Accent, string> = {
  ice: 'text-ice',
  gold: 'text-gold',
  platinum: 'text-platinum',
}

interface DeviceFrameProps {
  kind?: 'browser' | 'phone'
  accent?: Accent
  url?: string
  children: ReactNode
  className?: string
}

/**
 * CSS-3D device shell (titanium frame + curved glass) that hosts a real,
 * designed interface. Used to present projects like product launches.
 */
export function DeviceFrame({
  kind = 'browser',
  accent = 'ice',
  url,
  children,
  className,
}: DeviceFrameProps) {
  if (kind === 'phone') {
    return (
      <div className={cn('relative mx-auto w-[248px] sm:w-[280px]', className)}>
        {/* frame */}
        <div className="relative rounded-[2.6rem] border border-white/[0.12] bg-[linear-gradient(150deg,#3a4149_0%,#14171c_38%,#0b0d11_100%)] p-[10px] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)]">
          <div className="absolute inset-0 rounded-[2.6rem] bg-gradient-to-b from-white/15 via-transparent to-transparent opacity-60" />
          {/* buttons */}
          <span className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-full bg-white/15" />
          <span className="absolute -right-[3px] top-24 h-16 w-[3px] rounded-full bg-white/15" />
          {/* screen */}
          <div className="relative aspect-[9/19] overflow-hidden rounded-[2rem] border border-black/60 bg-ink-800">
            {/* notch */}
            <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />
            {children}
          </div>
        </div>
        <div
          className={cn(
            'pointer-events-none absolute inset-x-6 -bottom-8 h-16 rounded-full blur-3xl',
            accentGlow[accent],
          )}
        />
      </div>
    )
  }

  return (
    <div className={cn('relative w-full', className)}>
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(150deg,#1a1f26_0%,#0d1015_100%)] p-2 shadow-[0_60px_140px_-50px_rgba(0,0,0,0.95)] sm:p-3">
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent opacity-50" />
        {/* chrome bar */}
        <div className="relative flex items-center gap-2 px-1.5 pb-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <div className="ml-3 hidden h-6 flex-1 items-center rounded-md border border-white/[0.08] bg-black/40 px-3 sm:flex">
            <span className={cn('truncate font-mono text-[10px] tracking-wide', accentText[accent])}>
              {url ?? 'preview'}
            </span>
          </div>
        </div>
        {/* viewport */}
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-black/50 bg-ink-800">
          {children}
        </div>
      </div>
      <div
        className={cn(
          'pointer-events-none absolute inset-x-10 -bottom-8 h-16 rounded-full blur-3xl',
          accentGlow[accent],
        )}
      />
    </div>
  )
}
