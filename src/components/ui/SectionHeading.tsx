import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  index?: string
  eyebrow?: string
  title: ReactNode
  description?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {(eyebrow || index) && (
        <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-platinum/60">
          {index && <span className="text-ice/80">{index}</span>}
          {index && eyebrow && <span className="h-px w-8 bg-white/20" />}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}
      <h2 className="font-display text-[clamp(2rem,6vw,4.6rem)] font-medium leading-[0.98]">
        <Reveal variant="mask">
          <span className="metal-text">{title}</span>
        </Reveal>
      </h2>
      {description && (
        <Reveal variant="fade" delay={0.1}>
          <p
            className={cn(
              'max-w-2xl text-pretty text-sm leading-relaxed text-platinum/65 sm:text-base',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
