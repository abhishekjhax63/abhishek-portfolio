import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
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
  const reduced = useReducedMotion()

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {/* architectural light reveal — a thin illuminated rail draws the section
          structure in as it enters the viewport (scroll-driven, never cursor) */}
      <motion.span
        aria-hidden
        className={cn('block h-px w-40 origin-left', align === 'center' && 'origin-center')}
        style={{
          background:
            'linear-gradient(90deg, rgba(119,191,255,0.9), rgba(255,255,255,0.32) 46%, rgba(255,255,255,0))',
        }}
        initial={reduced ? false : { scaleX: 0, opacity: 0 }}
        whileInView={reduced ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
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
