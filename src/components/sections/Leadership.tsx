import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  BadgeCheck,
  BrainCircuit,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Flame,
  Network,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { SmartImage } from '../ui/SmartImage'
import { eventGallery, hackathonProfile, leadership } from '../../config/site'

/** Distinct icon per role id (text-only — no logos, no implied endorsement). */
const ROLE_ICONS: Record<string, typeof Cloud> = {
  'aws-community': Cloud,
  fireblaze: Flame,
  'quad-ai': BrainCircuit,
  events: CalendarCheck,
  network: Network,
}

/**
 * §15 — Beyond Code. Beyond Classrooms.
 * Community leadership roles, the verified event highlight and an
 * (optional) event gallery with a full-screen lightbox.
 */
export function Leadership() {
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const hasGallery = eventGallery.length > 0

  const close = useCallback(() => setActiveIndex(null), [])
  const goPrev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? i : (i - 1 + eventGallery.length) % eventGallery.length,
      ),
    [],
  )
  const goNext = useCallback(
    () => setActiveIndex((i) => (i === null ? i : (i + 1) % eventGallery.length)),
    [],
  )

  useEffect(() => {
    if (activeIndex === null) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeIndex, close, goPrev, goNext])

  useEffect(() => {
    if (activeIndex === null) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [activeIndex])

  const active = activeIndex === null ? null : eventGallery[activeIndex]

  return (
    <section id="leadership" className="relative w-full px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          index="15"
          eyebrow="Leadership"
          title={leadership.heading}
          description={leadership.intro}
        />

        {/* Verified highlight — the AWS community event */}
        <Reveal variant="scale" className="mt-14">
          <PremiumGlassBanner float className="overflow-hidden" surfaceClassName="p-8 sm:p-12">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(120%_120%_at_88%_0%,rgba(119,191,255,0.18),transparent_55%)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-ice/80">
                  <BadgeCheck className="h-4 w-4" aria-hidden />
                  Verified Highlight
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-pearl sm:text-3xl">
                  {leadership.highlight.label}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-platinum/70">
                  {leadership.highlight.description}
                </p>
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-center gap-6 rounded-2xl glass edge-light px-7 py-6">
                  <Trophy className="h-9 w-9 shrink-0 text-gold/80" aria-hidden />
                  <div>
                    <div className="metal-text font-display text-[clamp(2.6rem,7vw,4.2rem)] font-semibold leading-none">
                      {leadership.highlight.metric}
                    </div>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.28em] text-platinum/60">
                      {leadership.highlight.metricLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </PremiumGlassBanner>
        </Reveal>

        {/* Roles */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {leadership.roles.map((role, i) => {
            const Icon = ROLE_ICONS[role.id] ?? Sparkles
            return (
              <Reveal key={role.id} variant="fade" delay={i * 0.06} className="h-full">
                <PremiumGlassBanner
                  as="article"
                  className="h-full overflow-hidden transition-transform duration-500 ease-premium hover:-translate-y-1"
                  surfaceClassName="h-full p-6"
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-ice/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex h-full flex-col">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl glass edge-light text-ice">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-pearl">
                      {role.title}
                    </h3>
                    <div className="mt-1 text-[11px] uppercase tracking-[0.24em] text-gold/80">
                      {role.role}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-platinum/65">
                      {role.description}
                    </p>
                  </div>
                </PremiumGlassBanner>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="fade" delay={0.08} className="mt-8">
          <PremiumGlassBanner surfaceClassName="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                <Trophy className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold/75">
                  Hackathon participation
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-pearl">
                  {hackathonProfile.name}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-platinum/65">
                  {hackathonProfile.description}
                </p>
              </div>
            </div>
            <div className="shrink-0 rounded-xl border border-white/[0.08] bg-black/[0.14] px-4 py-3 text-sm text-platinum/75 sm:max-w-xs">
              {hackathonProfile.result}
              <span className="mt-1 block text-[10px] leading-relaxed text-platinum/40">
                {hackathonProfile.sourceNote}
              </span>
            </div>
          </PremiumGlassBanner>
        </Reveal>

        {/* Event gallery — rendered only when real photographs exist */}
        {hasGallery && (
          <div className="mt-16">
            <h3 className="font-display text-xl font-medium text-pearl sm:text-2xl">
              Event Gallery
            </h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {eventGallery.map((item, i) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl glass edge-light"
                >
                  <SmartImage
                    src={item.src || undefined}
                    alt={item.caption}
                    label={item.caption}
                    className="aspect-[4/3] w-full"
                    imgClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 to-transparent p-4 pt-10"
                  >
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-platinum/70">
                      {item.caption}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Open photo: ${item.caption}`}
                    className="absolute inset-0 z-10 cursor-zoom-in rounded-2xl focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ice/70"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full-screen lightbox */}
        <AnimatePresence>
          {active && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.caption}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
              onClick={close}
              className="fixed inset-0 z-[120] flex items-center justify-center bg-obsidian/[0.92] p-4 backdrop-blur-xl sm:p-8"
            >
              <motion.div
                initial={{ scale: reduced ? 1 : 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: reduced ? 1 : 0.96, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl"
              >
                <SmartImage
                  src={active.src || undefined}
                  alt={active.caption}
                  label={active.caption}
                  fit="contain"
                  className="h-[70vh] w-full rounded-2xl"
                />
                <div className="mt-4 text-center text-sm text-platinum/70">{active.caption}</div>

                <button
                  type="button"
                  onClick={close}
                  aria-label="Close gallery"
                  className="absolute -top-3 right-0 flex h-11 w-11 translate-y-[-100%] items-center justify-center rounded-full glass edge-light text-pearl sm:-right-3"
                >
                  <X className="h-5 w-5" aria-hidden />
                </button>

                {eventGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass edge-light text-pearl"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full glass edge-light text-pearl"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden />
                    </button>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
