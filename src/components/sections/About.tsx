import { ArrowDownRight, ArrowUpRight, Compass, Sparkles } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { MonogramMark } from '../ui/MonogramMark'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const themes = ['Technology', 'Design', 'Entrepreneurship', 'Real-world impact']

export function About() {
  const reduced = useReducedMotion()

  return (
    <section id="about" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-ice/[0.06] blur-[100px]"
      />
      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="About"
          title="More Than Just a Developer."
          description="Curiosity is where the work begins. Building is how I learn."
        />

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            {site.about.map((paragraph, index) => (
              <Reveal key={paragraph} variant={index === 0 ? 'mask' : 'fade'} delay={index * 0.04}>
                <p className="text-pretty text-sm leading-[1.9] text-platinum/75 sm:text-base">
                  {paragraph}
                </p>
              </Reveal>
            ))}
            <Reveal variant="fade" delay={0.12}>
              <button
                type="button"
                onClick={() => scrollToSection('#journey')}
                className="group mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ice transition-colors hover:text-pearl"
              >
                Follow the journey
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Reveal>
          </div>

          <Reveal variant="scale" delay={0.08} className="lg:col-span-5">
            <PremiumGlassBanner className="overflow-hidden" surfaceClassName="p-7 sm:p-8">
              <motion.div
                aria-hidden
                className="absolute -right-12 -top-14 h-44 w-44 rounded-full border border-ice/20"
                animate={reduced ? undefined : { rotate: 360 }}
                transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ice/25 bg-ice/[0.07] text-ice">
                  <Compass className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.3em] text-platinum/45">
                  A curious mind, in progress
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium text-pearl">
                  {site.professionalName}
                </h3>
                <p className="mt-2 text-sm text-platinum/60">{site.education}</p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {themes.map((theme) => (
                    <span
                      key={theme}
                      className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.025] px-3 py-2 text-xs text-platinum/75"
                    >
                      <Sparkles className="h-3 w-3 text-gold/80" />
                      {theme}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04]">
                      <MonogramMark className="h-5 w-5" />
                    </span>
                    <span className="text-xs text-platinum/55">Curiosity. Creativity. Code.</span>
                  </div>
                  <ArrowDownRight className="h-4 w-4 text-ice/70" />
                </div>
              </div>
            </PremiumGlassBanner>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
