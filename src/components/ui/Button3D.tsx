import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '../../lib/utils'

type Variant = 'metal' | 'glass' | 'gold' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface Button3DProps {
  children: ReactNode
  variant?: Variant
  size?: Size
  to?: string
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  withArrow?: boolean
  icon?: ReactNode
  className?: string
  ariaLabel?: string
  disabled?: boolean
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-[11px] tracking-[0.18em]',
  md: 'h-12 px-7 text-xs tracking-[0.2em]',
  lg: 'h-14 px-9 text-[13px] tracking-[0.22em]',
}

const variantClass: Record<Variant, string> = {
  metal:
    'border border-white/60 text-obsidian bg-[linear-gradient(180deg,#ffffff_0%,#e8edf2_32%,#c7cdd4_62%,#aeb6bf_100%)] shadow-[0_20px_42px_-18px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.98),inset_0_-2px_5px_rgba(57,65,74,0.32)] hover:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,1),inset_0_-2px_5px_rgba(57,65,74,0.25)]',
  glass:
    'border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.16),rgba(255,255,255,0.045)_45%,rgba(255,255,255,0.08))] text-pearl shadow-[inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(0,0,0,0.3),0_16px_38px_-22px_rgba(0,0,0,0.9)] backdrop-blur-2xl hover:border-white/40 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_20px_42px_-20px_rgba(119,191,255,0.24)]',
  gold:
    'border border-[#f4e9cf]/60 text-obsidian bg-[linear-gradient(180deg,#f6ead0_0%,#d8c199_45%,#b79c6a_100%)] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.8)]',
  ghost:
    'text-platinum border border-white/[0.16] bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.015))] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_32px_-22px_rgba(0,0,0,0.9)] backdrop-blur-xl hover:bg-white/[0.07] hover:border-white/30',
}

export function Button3D({
  children,
  variant = 'metal',
  size = 'md',
  to,
  href,
  onClick,
  type = 'button',
  withArrow = true,
  icon,
  className,
  ariaLabel,
  disabled,
}: Button3DProps) {
  const inner = (
    <>
      {/* liquid-glass inner top reflection */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
      />
      {/* animated shining border */}
      <span aria-hidden className="btn-border-shine" />
      {/* light sweep */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 group-hover:animate-sweep group-hover:opacity-100" />
      </span>
      <span className="relative z-10 flex items-center justify-center gap-2.5 font-display font-semibold uppercase">
        {icon}
        <span>{children}</span>
        {withArrow && (
          <span className="relative inline-flex w-4 overflow-hidden">
            <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-4" />
            <ArrowRight className="absolute h-4 w-4 -translate-x-4 transition-transform duration-500 ease-premium group-hover:translate-x-0" />
          </span>
        )}
      </span>
    </>
  )

  const shared =
    'group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-display will-change-transform transition-[transform,box-shadow,border-color,background] duration-200 ease-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:cursor-not-allowed'

  const classes = cn(shared, sizes[size], variantClass[variant], className)

  const motionProps = {
    style: {
      transformPerspective: 900,
      transformStyle: 'preserve-3d' as const,
    },
    whileHover: disabled ? undefined : { y: -1 },
    whileTap: disabled ? undefined : { scale: 0.955, y: 2 },
  }

  if (to) {
    return (
      <motion.div className="inline-block" {...motionProps}>
        <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
          {inner}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel ?? (typeof children === 'string' ? children : undefined)}
        {...motionProps}
      >
        {inner}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(classes, disabled && 'pointer-events-none opacity-50')}
      {...motionProps}
    >
      {inner}
    </motion.button>
  )
}
