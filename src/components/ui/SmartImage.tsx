import { useState } from 'react'
import { cn } from '../../lib/utils'
import { MonogramMark } from './MonogramMark'

interface SmartImageProps {
  src?: string
  alt: string
  className?: string
  imgClassName?: string
  /** Shown inside the designed fallback */
  label?: string
  /** object-fit */
  fit?: 'cover' | 'contain'
  loading?: 'lazy' | 'eager'
}

/**
 * Image that NEVER renders a broken asset.
 * When `src` is missing or fails to load, a designed monogram panel is shown.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  label,
  fit = 'cover',
  loading = 'lazy',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false)
  const showFallback = !src || failed

  return (
    <div className={cn('relative overflow-hidden bg-ink-700', className)}>
      {showFallback ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[radial-gradient(120%_120%_at_50%_0%,#1b2029_0%,#0a0c10_60%,#050608_100%)]">
          <div className="absolute inset-0 opacity-[0.14] [background:linear-gradient(0deg,rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:28px_28px]" />
          <MonogramMark className="relative h-14 w-14 opacity-90" />
          {label && (
            <span className="relative px-6 text-center text-[10px] uppercase tracking-[0.3em] text-platinum/45">
              {label}
            </span>
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          onError={() => setFailed(true)}
          className={cn(
            'h-full w-full',
            fit === 'cover' ? 'object-cover' : 'object-contain',
            imgClassName,
          )}
        />
      )}
    </div>
  )
}
