import { BookOpen, GraduationCap, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../../config/site'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Education() {
  const reduced = useReducedMotion()
  const education = site.educationCard

  return (
    <section id="education" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="Education"
          title="Learning by Building."
          description="A Computer Science foundation, extended through practical experiments and products."
        />

        <Reveal variant="scale" className="mt-12">
          <PremiumGlassBanner className="overflow-hidden" surfaceClassName="p-6 sm:p-10">
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full bg-ice/[0.08] blur-[90px]"
              animate={reduced ? undefined : { scale: [1, 1.12, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div className="relative grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ice/25 bg-ice/[0.08] text-ice">
                    <GraduationCap className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <span className="rounded-full border border-gold/25 bg-gold/[0.06] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-gold">
                    {education.level}
                  </span>
                </div>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.28em] text-platinum/45">
                  {education.university}
                </p>
                <h3 className="mt-3 font-display text-3xl font-medium leading-tight text-pearl sm:text-4xl">
                  {education.degree}
                </h3>
                <p className="mt-2 text-base text-ice/85">{education.specialization}</p>
                <p className="mt-6 max-w-2xl text-sm leading-relaxed text-platinum/70">
                  {education.description}
                </p>
                <div className="mt-7 inline-flex items-center gap-2 text-xs text-platinum/55">
                  <MapPin className="h-4 w-4 text-gold/80" />
                  Patna, Bihar, India
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-black/[0.16] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-platinum/55">
                  <BookOpen className="h-4 w-4 text-ice" />
                  Academic interests
                </div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2">
                  {education.interests.map((interest, index) => (
                    <div
                      key={interest}
                      className="flex min-h-12 items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] px-3"
                    >
                      <span className="font-mono text-[10px] text-gold/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm text-platinum/75">{interest}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </PremiumGlassBanner>
        </Reveal>
      </div>
    </section>
  )
}
