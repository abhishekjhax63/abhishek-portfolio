import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  /** mask = clip reveal (default). fade = subtle up fade (used sparingly) */
  variant?: 'mask' | 'fade' | 'scale'
  once?: boolean
  amount?: number
}

/**
 * Primary entrance animation. Uses movement + masking + perspective
 * (as required) rather than plain fade-ins.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'mask',
  once = true,
  amount = 0.35,
}: RevealProps) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  const variants = {
    mask: {
      hidden: { y: '110%', rotate: 2, opacity: 0 },
      show: { y: '0%', rotate: 0, opacity: 1 },
    },
    fade: {
      hidden: { y: 26, opacity: 0 },
      show: { y: 0, opacity: 1 },
    },
    scale: {
      hidden: { scale: 0.92, opacity: 0, filter: 'blur(6px)' },
      show: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    },
  }[variant]

  if (variant === 'mask') {
    return (
      <span className={cn('inline-block overflow-hidden align-bottom', className)}>
        <motion.span
          className="inline-block will-change-transform"
          initial="hidden"
          whileInView="show"
          viewport={{ once, amount }}
          variants={variants}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.span>
      </span>
    )
  }

  return (
    <motion.div
      className={cn('will-change-transform', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      variants={variants}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
