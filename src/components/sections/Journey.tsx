import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  CalendarCheck,
  Cloud,
  CodeXml,
  FlaskConical,
  GraduationCap,
  PenTool,
  Rocket,
  Sparkles,
  Swords,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { journey, type TimelineEntry } from '../../config/site'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { useInViewport } from '../../lib/useInViewport'
import { cn } from '../../lib/utils'

/**
 * Config stores icon names as strings — resolved here.
 * Note: 'Code2' was renamed upstream to 'CodeXml' in the installed lucide-react.
 */
const CHAPTER_ICONS: Record<string, LucideIcon> = {
  GraduationCap,
  Code2: CodeXml,
  PenTool,
  Rocket,
  Cloud,
  FlaskConical,
  Swords,
  Users,
  CalendarCheck,
}

/** Shared observer band so an entry highlights only near the viewport centre. */
const CENTER_BAND: IntersectionObserverInit = {
  rootMargin: '-45% 0px -45% 0px',
  threshold: 0,
}

/** A single scroll-controlled chapter, alternating sides on large screens. */
function JourneyEntry({ entry, index }: { entry: TimelineEntry; index: number }) {
  const { ref, inView } = useInViewport<HTMLLIElement>(CENTER_BAND)
  const reduced = useReducedMotion()
  const Icon = CHAPTER_ICONS[entry.icon] ?? Sparkles
  const isLeft = index % 2 === 0

  return (
    <li ref={ref} className="relative pb-14 last:pb-0 sm:pb-16">
      {/* marker on the rail */}
      <span
        aria-hidden
        className="absolute left-[22px] top-6 z-20 -translate-x-1/2 lg:left-1/2"
      >
        <span className="relative flex h-4 w-4 items-center justify-center">
          {inView && !reduced && (
            <span className="absolute inset-0 animate-pulseRing rounded-full border border-ice/50" />
          )}
          <span
            className={cn(
              'absolute inset-0 rounded-full border transition-colors duration-500',
              inView ? 'border-ice/70 bg-ice/15' : 'border-white/20 bg-obsidian',
            )}
          />
          <span
            className={cn(
              'relative h-1.5 w-1.5 rounded-full transition-colors duration-500',
              inView ? 'bg-ice' : 'bg-white/35',
            )}
          />
        </span>
      </span>

      {/* content — single left column on mobile, alternating halves on lg */}
      <div
        className={cn(
          'pl-14 lg:pl-0',
          isLeft
            ? 'lg:mr-auto lg:w-[calc(50%-3rem)] lg:pr-2 lg:text-right'
            : 'lg:ml-auto lg:w-[calc(50%-3rem)] lg:pl-2',
        )}
      >
        <Reveal variant="fade">
          <div
            className={cn(
              'rounded-2xl border p-6 transition-colors duration-500',
              inView
                ? 'border-ice/25 bg-white/[0.045]'
                : 'border-white/[0.08] bg-white/[0.02] hover:border-white/15',
            )}
          >
            <div className={cn('flex items-center gap-3', isLeft && 'lg:flex-row-reverse')}>
              <span
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500',
                  inView
                    ? 'border-ice/40 bg-ice/10 text-ice'
                    : 'border-white/[0.12] bg-white/[0.03] text-platinum/70',
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-platinum/50">
                {entry.label}
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold tracking-editorial text-pearl sm:text-2xl">
              <Reveal variant="mask">{entry.title}</Reveal>
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-platinum/65">{entry.description}</p>

            {/* Only rendered when a real date exists in the config. */}
            {entry.date && (
              <time className="mt-4 block font-mono text-[10px] uppercase tracking-[0.28em] text-gold/80">
                {entry.date}
              </time>
            )}
          </div>
        </Reveal>
      </div>
    </li>
  )
}

/**
 * §17 — The Journey.
 * A cinematic, scroll-controlled vertical timeline. The rail fills as the
 * section scrolls; each chapter reveals and highlights when centred.
 */
export function Journey() {
  const railRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 0.75', 'end 0.55'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const scaleY = useTransform(smooth, (v) => (reduced ? 1 : v))

  return (
    <section id="journey" className="relative w-full px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          index="17"
          eyebrow="The Journey"
          title="My Journey So Far"
          description="From first lines of code to leading communities — a continuous, hands-on build."
        />

        <div ref={railRef} className="relative mt-16 sm:mt-20">
          {/* rail track */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-[22px] w-px -translate-x-1/2 bg-white/[0.09] lg:left-1/2"
          />
          {/* scroll-driven progress line */}
          <motion.div
            aria-hidden
            style={{ x: '-50%', scaleY }}
            className="absolute inset-y-0 left-[22px] w-px origin-top bg-gradient-to-b from-ice via-gold to-platinum/60 shadow-[0_0_24px_-4px_rgba(119,191,255,0.55)] lg:left-1/2"
          />

          <ol className="relative m-0 list-none p-0">
            {journey.map((entry, i) => (
              <JourneyEntry key={entry.id} entry={entry} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
