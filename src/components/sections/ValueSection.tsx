import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { Hammer, PenTool, Sparkles, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { valuePillars, valueStatement } from '../../config/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { cn } from '../../lib/utils'

type Pillar = (typeof valuePillars)[number]
type Accent = Pillar['accent']

/** Config stores icon names as strings — resolved here to real components. */
const PILLAR_ICONS: Record<string, LucideIcon> = {
  Hammer,
  PenTool,
  TrendingUp,
  Users,
}

/** Per-pillar visual accent (never purple — ice / gold / platinum only). */
const ACCENT: Record<
  Accent,
  { ring: string; text: string; glow: string; bar: string }
> = {
  ice: {
    ring: 'border-ice/25',
    text: 'text-ice',
    glow: 'rgba(119,191,255,0.42)',
    bar: 'from-ice/70',
  },
  gold: {
    ring: 'border-gold/25',
    text: 'text-gold',
    glow: 'rgba(203,181,139,0.4)',
    bar: 'from-gold/70',
  },
  platinum: {
    ring: 'border-white/20',
    text: 'text-platinum',
    glow: 'rgba(199,205,212,0.34)',
    bar: 'from-platinum/60',
  },
}

/**
 * A single capability rendered as a pseudo-3D interactive tile:
 * pointer-driven perspective tilt, cursor-following specular light,
 * a spring hover lift and a ghosted key word for typographic depth.
 */
function ValueTile({ pillar, index }: { pillar: Pillar; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const Icon = PILLAR_ICONS[pillar.icon] ?? Sparkles
  const accent = ACCENT[pillar.accent]

  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 150, damping: 18, mass: 0.4 })
  const rotateY = useSpring(ry, { stiffness: 150, damping: 18, mass: 0.4 })

  const hx = useMotionValue(50)
  const hy = useMotionValue(50)
  const highlight = useTransform(
    [hx, hy],
    ([x, y]: number[]) =>
      `radial-gradient(240px circle at ${x}% ${y}%, ${accent.glow}, transparent 62%)`,
  )

  function handleMove(e: ReactPointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    hx.set(px * 100)
    hy.set(py * 100)
    ry.set((px - 0.5) * 14)
    rx.set((py - 0.5) * -12)
  }

  function handleLeave() {
    rx.set(0)
    ry.set(0)
    hx.set(50)
    hy.set(50)
  }

  return (
    <motion.div
      className="perspective-1000 h-full"
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.article
        ref={ref}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY }}
        whileHover={reduced ? undefined : { y: -10 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className={cn(
          'group relative flex h-full min-h-[19rem] flex-col justify-between overflow-hidden rounded-3xl border bg-graphite/70 p-6 sm:p-7',
          'edge-light will-change-transform',
          accent.ring,
        )}
      >
        {/* cursor-following specular light */}
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: highlight }}
        />
        {/* top sheen line */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        {/* ghosted key word (typographic depth) */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-2 -left-1 select-none font-display text-[4.5rem] font-semibold leading-none tracking-tightest text-white/[0.045] sm:text-[5.5rem]"
        >
          {pillar.key}
        </span>

        <div className="relative z-10 flex items-center justify-between gap-4">
          <span
            className={cn(
              'inline-flex h-14 w-14 items-center justify-center rounded-2xl border bg-white/[0.03]',
              accent.ring,
            )}
            style={{ boxShadow: `0 0 34px -12px ${accent.glow}` }}
          >
            <Icon className={cn('h-6 w-6', accent.text)} strokeWidth={1.6} aria-hidden />
          </span>
          <span className="font-mono text-[11px] tracking-[0.34em] text-platinum/45">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="relative z-10 mt-8">
          <h3 className="font-display text-2xl font-semibold tracking-editorial text-pearl">
            {pillar.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-platinum/65">{pillar.description}</p>
          <span
            aria-hidden
            className={cn('mt-6 block h-px w-16 bg-gradient-to-r to-transparent', accent.bar)}
          />
        </div>
      </motion.article>
    </motion.div>
  )
}

/** Tasteful looping marquee of the four capabilities — decorative only. */
function ValueMarquee() {
  const reduced = useReducedMotion()
  const words = valuePillars.map((p) => p.key)

  return (
    <div
      aria-hidden
      className="relative mt-14 overflow-hidden border-y border-white/[0.07] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"
    >
      <motion.div
        className="flex w-max"
        animate={reduced ? undefined : { x: ['0%', '-50%'] }}
        transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center">
            {words.map((w) => (
              <span key={w} className="flex items-center">
                <span className="px-8 font-display text-sm font-medium uppercase tracking-[0.42em] text-platinum/45">
                  {w}
                </span>
                <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-gold/50" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  )
}

/**
 * §16 — How I Create Value.
 * The four capabilities (BUILD · DESIGN · GROW · LEAD) presented as
 * interactive pseudo-3D tiles, closed by the value statement pull-quote.
 */
export function ValueSection() {
  return (
    <section id="value" className="relative w-full px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          index="16"
          eyebrow="Value Proposition"
          title="How I Create Value"
          description="Four capabilities I bring to every product, community and collaboration."
        />

        <ValueMarquee />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {valuePillars.map((pillar, i) => (
            <ValueTile key={pillar.id} pillar={pillar} index={i} />
          ))}
        </div>

        <Reveal variant="fade">
          <blockquote className="relative mx-auto mt-20 max-w-4xl text-center">
            <span
              aria-hidden
              className="mx-auto mb-8 block h-10 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent"
            />
            <p className="font-display text-[clamp(1.5rem,3.4vw,2.9rem)] font-medium leading-[1.18] tracking-editorial">
              <span className="metal-text">{valueStatement}</span>
            </p>
            <footer className="mt-7 font-mono text-[10px] uppercase tracking-[0.34em] text-platinum/45">
              Abhishek Jha
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}
