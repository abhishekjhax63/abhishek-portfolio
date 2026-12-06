import { useRef, type ReactNode, type MouseEvent } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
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
  /** Magnetic + highlight interactions (auto-disabled on touch) */
  magnetic?: boolean
}

const sizes: Record<Size, string> = {
  sm: 'h-10 px-5 text-[11px] tracking-[0.18em]',
  md: 'h-12 px-7 text-xs tracking-[0.2em]',
  lg: 'h-14 px-9 text-[13px] tracking-[0.22em]',
}

const variantClass: Record<Variant, string> = {
  metal:
    'text-obsidian bg-[linear-gradient(180deg,#f7f8fa_0%,#d7dbe0_45%,#b7bec7_100%)] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-2px_4px_rgba(0,0,0,0.25)]',
  glass:
    'text-pearl glass hover:border-white/25',
  gold:
    'text-obsidian bg-[linear-gradient(180deg,#f6ead0_0%,#d8c199_45%,#b79c6a_100%)] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.8)]',
  ghost:
    'text-platinum border border-white/[0.12] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20',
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
  magnetic = true,
}: Button3DProps) {
  const ref = useRef<HTMLElement | null>(null)
  const isTouch =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
  const enableMagnet = magnetic && !isTouch && !disabled

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.42 })
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.42 })

  // cursor-following highlight position
  const hx = useMotionValue(50)
  const hy = useMotionValue(50)
  const highlight = useTransform(
    [hx, hy],
    ([x, y]: number[]) =>
      `radial-gradient(120px circle at ${x}% ${y}%, rgba(255,255,255,0.55), transparent 60%)`,
  )

  function handleMove(e: MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    hx.set(px * 100)
    hy.set(py * 100)
    if (enableMagnet) {
      mx.set((px - 0.5) * 14)
      my.set((py - 0.5) * 10)
    }
  }

  function handleLeave() {
    mx.set(0)
    my.set(0)
    hx.set(50)
    hy.set(50)
  }

  const inner = (
    <>
      {/* cursor-following specular highlight */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: highlight }}
      />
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
    'group relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-display will-change-transform active:scale-[0.97] transition-[transform,box-shadow,border-color,background] duration-200 ease-premium'

  const classes = cn(shared, sizes[size], variantClass[variant], className)

  const motionProps = {
    style: { x: enableMagnet ? sx : 0, y: enableMagnet ? sy : 0 },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    whileTap: { scale: 0.955, y: 2 },
  }

  if (to) {
    return (
      <motion.div
        ref={(n) => {
          ref.current = n
        }}
        className="inline-block"
        {...motionProps}
      >
        <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
          {inner}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        ref={(n) => {
          ref.current = n
        }}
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
      ref={(n) => {
        ref.current = n
      }}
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
