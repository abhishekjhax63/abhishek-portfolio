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
            className="relative mt-14 h-[72vh] min-h-[560px] w-full overflow-hidden rounded-[32px] border border-white/[0.08]"
          >
            <Suspense fallback={null}>
              <DoorsStage onSelect={enter} />
            </Suspense>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-platinum/50">
                Hover to illuminate · Click to open
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ice/60">
                06 Doors
              </span>
            </div>
            <div className="pointer-events-none absolute inset-0 rounded-[32px] shadow-[inset_0_0_120px_20px_rgba(5,6,8,0.85)]" />
          </motion.div>
        ) : (
          /* mobile / low-power: responsive two-column exhibition gallery */
          <>
            <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {doors.map((door) => (
                <button
                  key={door.id}
                  onClick={() => enter(door.id)}
                  className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl glass-strong edge-light p-4 text-left sm:p-5"
                >
                  <span
                    className={cn(
                      'absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent',
                      accentBar[door.accent],
                    )}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(120% 80% at 50% 0%, rgba(119,191,255,0.14), transparent 70%)',
                    }}
                  />
                  <span className="relative font-mono text-[11px] tracking-[0.3em] text-ice/80">
                    {door.number}
                  </span>
                  <div className="relative">
                    <h3 className="font-display text-base font-semibold leading-tight text-pearl sm:text-lg">
                      {door.title}
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-platinum/45">
                      {door.tagline}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-pearl/90">
                      Open
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <Reveal variant="fade">
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-platinum/40">
                Two columns · Tap a door to enter
              </p>
            </Reveal>
          </>
        )}
      </div>
    </section>
  )
}
