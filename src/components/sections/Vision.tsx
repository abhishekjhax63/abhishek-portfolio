import { ArrowUpRight, Orbit } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Vision() {
  const reduced = useReducedMotion()

  return (
    <section id="vision" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_45%,rgba(203,181,139,0.07),transparent_75%)]"
      />
      <div className="relative mx-auto max-w-8xl">
        <SectionHeading eyebrow="My Vision" title="The Future Is Built, Not Predicted." />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal variant="scale">
            <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">
              {[1, 2, 3].map((ring, index) => (
                <motion.div
                  key={ring}
                  aria-hidden
                  className="absolute rounded-full border border-ice/[0.14]"
                  style={{ inset: `${index * 13}%`, rotate: `${(index - 1) * 24}deg` }}
                  animate={reduced ? undefined : { rotate: [`${(index - 1) * 24}deg`, `${(index - 1) * 24 + 360}deg`] }}
                  transition={{ duration: 34 + index * 9, repeat: Infinity, ease: 'linear' }}
                />
              ))}
              <span className="absolute h-48 w-48 rounded-full bg-ice/[0.06] blur-3xl" />
              <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-white/[0.14] bg-graphite/80 shadow-[0_0_80px_-34px_rgba(119,191,255,0.55)] backdrop-blur-xl sm:h-36 sm:w-36">
                <Orbit className="h-12 w-12 text-ice/80 sm:h-14 sm:w-14" strokeWidth={1} />
              </div>
              <span className="absolute right-[22%] top-[24%] h-2 w-2 rounded-full bg-gold shadow-[0_0_20px_rgba(203,181,139,0.8)]" />
              <span className="absolute bottom-[20%] left-[23%] h-1.5 w-1.5 rounded-full bg-ice shadow-[0_0_18px_rgba(119,191,255,0.8)]" />
            </div>
          </Reveal>

          <Reveal variant="fade" delay={0.08}>
            <PremiumGlassBanner surfaceClassName="p-7 sm:p-9">
              <p className="text-pretty text-base leading-[1.85] text-platinum/75 sm:text-lg">
                {site.vision}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {site.visionFocus.map((focus) => (
                  <span
                    key={focus}
                    className="rounded-full border border-white/[0.1] bg-white/[0.025] px-3 py-2 text-xs text-platinum/70"
                  >
                    {focus}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="group mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border border-ice/25 bg-ice/[0.08] px-5 text-sm font-medium text-ice transition-colors hover:bg-ice/[0.14]"
              >
                Build something together
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </PremiumGlassBanner>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
