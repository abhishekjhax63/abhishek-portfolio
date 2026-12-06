import { useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { RotateCw } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { SmartImage } from '../ui/SmartImage'
import { MonogramMark } from '../ui/MonogramMark'
import { site } from '../../config/site'
import { cn } from '../../lib/utils'

/** Ability list rendered on the reverse of the card (spec §14). */
const CAPABILITIES = [
  'Web Development',
  'UI/UX Design',
  'AI & Cloud Computing',
  'Product Development',
  'Digital Marketing',
  'Community Leadership',
  'Event Management',
]

/**
 * §14 — The Ability Card
 * A premium 3D floating glass identity card with an accessible flip interaction.
 */
export function AbilityCard() {
  const reduced = useReducedMotion()
  const [flipped, setFlipped] = useState(false)

  const rotateY = useMotionValue(0)
  const rotateX = useMotionValue(0)
  const sRotY = useSpring(rotateY, { stiffness: 130, damping: 18, mass: 0.6 })
  const sRotX = useSpring(rotateX, { stiffness: 160, damping: 20 })

  function flipTo(next: boolean) {
    setFlipped(next)
    rotateY.set(next ? 180 : 0)
    rotateX.set(0)
  }

  function toggleFlip() {
    flipTo(!flipped)
  }

  function onClick() {
    toggleFlip()
  }

  function onKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault()
      toggleFlip()
    }
  }

  return (
    <section id="abilities" className="relative w-full px-5 py-28 sm:px-8 sm:py-36">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          index="14"
          eyebrow="Identity"
          title="The Ability Card"
          description="A premium, floating identity card. Flip it to explore the capabilities and interests that shape my work."
          align="center"
        />

        <div className="mt-16 flex flex-col items-center">
          <Reveal variant="scale" className="w-full max-w-[380px]">
            <div className={cn('perspective-1000 w-full', !reduced && 'animate-float')}>
              <motion.div
                role="button"
                tabIndex={0}
                aria-label={
                  flipped
                    ? 'Ability card, reverse side shown. Activate to flip to the front.'
                    : 'Ability card, front side shown. Activate to flip to the reverse.'
                }
                onClick={onClick}
                onKeyDown={onKeyDown}
                style={{ rotateX: sRotX, rotateY: sRotY, transformStyle: 'preserve-3d' }}
                className={cn(
                  'preserve-3d relative aspect-[3/4] w-full select-none rounded-[26px] outline-none',
                  'focus-visible:ring-2 focus-visible:ring-ice/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian',
                )}
              >
                {/* ---------------- FRONT ---------------- */}
                <div className="backface-hidden absolute inset-0 overflow-hidden rounded-[26px] glass-strong edge-light">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-70 [background:conic-gradient(from_210deg_at_30%_-10%,rgba(119,191,255,0.18),transparent_30%,rgba(203,181,139,0.16)_55%,transparent_75%,rgba(119,191,255,0.14))]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
                  >
                    <span className="absolute inset-0 animate-shimmer bg-metal-sweep bg-[length:240%_100%] opacity-[0.16] mix-blend-overlay" />
                  </span>

                  <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <MonogramMark className="h-7 w-7" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-platinum/55">
                        Identity · AJ
                      </span>
                    </div>

                    <div className="relative mt-5 flex-1 overflow-hidden rounded-2xl border border-white/10">
                      <SmartImage
                        src={site.portrait || undefined}
                        alt={site.portraitAlt}
                        label={site.name}
                        className="h-full w-full"
                      />
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/10 to-transparent"
                      />
                    </div>

                    <div className="mt-5">
                      <div className="font-display text-xl font-semibold text-pearl">
                        {site.name}
                      </div>
                      <div className="mt-1 text-[11px] uppercase tracking-[0.22em] text-ice/80">
                        Creative Developer & Product Builder
                      </div>
                      <div className="mt-2 text-[11px] text-platinum/60">Amity University Patna</div>
                    </div>
                  </div>
                </div>

                {/* ---------------- BACK ---------------- */}
                <div
                  className="backface-hidden absolute inset-0 overflow-hidden rounded-[26px] glass-strong edge-light"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-70 [background:conic-gradient(from_30deg_at_70%_110%,rgba(203,181,139,0.18),transparent_35%,rgba(119,191,255,0.16)_60%,transparent_80%,rgba(203,181,139,0.12))]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
                  >
                    <span className="absolute inset-0 animate-shimmer bg-metal-sweep bg-[length:240%_100%] opacity-[0.16] mix-blend-overlay" />
                  </span>

                  <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-gold/80">
                        Capabilities
                      </span>
                      <MonogramMark className="h-6 w-6" gold />
                    </div>

                    <ul className="mt-4 flex flex-1 flex-col justify-center gap-2.5">
                      {CAPABILITIES.map((capability, i) => (
                        <li key={capability} className="flex items-center gap-3">
                          <span className="font-mono text-[9px] text-ice/60">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span aria-hidden className="h-px w-3 bg-white/20" />
                          <span className="text-[13px] text-platinum/85">{capability}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 border-t border-white/[0.08] pt-3 text-[10px] uppercase tracking-[0.24em] text-platinum/45">
                      {site.location}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          <p className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-platinum/55">
            <RotateCw className="h-3.5 w-3.5" aria-hidden />
            Flip to explore capabilities
          </p>

          <button
            type="button"
            onClick={toggleFlip}
            aria-label="Flip card"
            className="mt-5 inline-flex min-h-11 items-center gap-2.5 rounded-full glass edge-light px-6 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-pearl transition-transform duration-300 ease-premium hover:scale-[1.03] active:scale-95"
          >
            <RotateCw className="h-4 w-4" aria-hidden />
            Flip card
          </button>
        </div>
      </div>
    </section>
  )
}
