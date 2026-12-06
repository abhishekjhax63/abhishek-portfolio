import { Suspense, lazy, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { doors } from '../../config/doors'
import { isLiteProfile } from '../../lib/useDeviceInfo'
import { cn } from '../../lib/utils'

/* The 3D corridor is code-split so three.js is never part of the entry graph. */
const DoorsStage = lazy(() =>
  import('../three/DoorsStage').then((m) => ({ default: m.DoorsStage })),
)

const accentBar: Record<string, string> = {
  ice: 'from-ice/80',
  gold: 'from-gold/80',
  platinum: 'from-platinum/80',
}

export function Doors() {
  const navigate = useNavigate()
  // Decided synchronously from the pre-paint profile: low-powered devices get
  // the native card layout immediately (no 3D flash, no three.js download).
  const [lite] = useState(isLiteProfile)
  const use3D = !lite

  function enter(id: string) {
    navigate(`/door/${id}`)
  }

  return (
    <section id="doors" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Interactive Corridor"
          title="Step Into My World."
          description="Six doors. Six disciplines. Move through the space — each door opens into a dedicated experience built around what I do."
        />

        {/* desktop: genuine 3D corridor */}
        {use3D ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-14 h-[64vh] min-h-[520px] w-full overflow-hidden rounded-[32px] border border-white/[0.08]"
          >
            <Suspense fallback={null}>
              <DoorsStage onSelect={enter} />
            </Suspense>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-platinum/50">
                Hover a door · Click to enter
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ice/60">
                06 Doors
              </span>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[32px] shadow-[inset_0_0_120px_20px_rgba(5,6,8,0.85)]" />
          </motion.div>
        ) : (
          /* mobile / low-power: swipeable native-feeling door cards */
          <>
            <div className="mt-12 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:-mx-8 sm:px-8">
              {doors.map((door) => (
                <button
                  key={door.id}
                  onClick={() => enter(door.id)}
                  className="group relative w-[78vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-3xl glass-strong edge-light p-6 text-left sm:w-[340px]"
                >
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent',
                      accentBar[door.accent],
                    )}
                  />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-[0.3em] text-ice/80">
                      {door.number}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.24em] text-platinum/45">
                      {door.tagline}
                    </span>
                  </div>
                  <h3 className="mt-10 font-display text-2xl font-semibold text-pearl">
                    {door.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-platinum/60">
                    {door.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {door.skills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-platinum/60"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-pearl">
                    Enter
                    <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                  </span>
                </button>
              ))}
            </div>
            <Reveal variant="fade">
              <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-platinum/40">
                Swipe to explore · Tap to enter
              </p>
            </Reveal>
          </>
        )}
      </div>
    </section>
  )
}
