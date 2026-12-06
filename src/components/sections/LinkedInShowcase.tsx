import { ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { site } from '../../config/site'
import { Button3D } from '../ui/Button3D'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function LinkedInShowcase() {
  const reduced = useReducedMotion()
  const linkedinUrl = site.socials.find((social) => social.id === 'linkedin')?.url

  if (!linkedinUrl) return null

  return (
    <section id="linkedin" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_50%_50%,rgba(119,191,255,0.07),transparent_75%)]" />
      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="LinkedIn"
          title="Let’s Build a Professional Connection."
          description="Connect with me around creative development, product ideas, student communities and opportunities to learn together."
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal variant="fade">
            <div className="max-w-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ice/70">
                Professional profile
              </p>
              <h3 className="mt-4 font-display text-3xl font-medium leading-tight text-pearl sm:text-4xl">
                A clear place to follow what I’m building.
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-platinum/70 sm:text-base">
                I’m a first-year Computer Science and Engineering student at{' '}
                {site.educationCard.university}, exploring product development, UI/UX, AI, cloud
                computing and technology communities.
              </p>
              <div className="mt-6 flex flex-col gap-3 text-sm text-platinum/65">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-ice" />
                  {site.location}
                </span>
                <span className="inline-flex items-center gap-2.5">
                  <BriefcaseBusiness className="h-4 w-4 text-gold" />
                  Student builder · Developer · UI/UX designer
                </span>
              </div>
              <Button3D className="mt-8" href={linkedinUrl} variant="metal">
                Connect on LinkedIn
              </Button3D>
            </div>
          </Reveal>

          <Reveal variant="scale" className="mx-auto w-full max-w-[340px]">
            <motion.div
              initial={reduced ? false : { y: 18, rotateY: -7, rotateZ: -2 }}
              whileInView={reduced ? undefined : { y: 0, rotateY: -3, rotateZ: -1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="perspective-1000"
            >
              <div className="relative rounded-[3rem] border border-white/20 bg-[linear-gradient(145deg,#727b86_0%,#242a32_18%,#11151a_75%,#555e69_100%)] p-[9px] shadow-[0_45px_110px_-35px_rgba(0,0,0,0.95),0_0_55px_-30px_rgba(119,191,255,0.55)]">
                <span aria-hidden className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-full bg-white/35" />
                <span aria-hidden className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-full bg-white/30" />
                <div className="relative overflow-hidden rounded-[2.45rem] border border-black/60 bg-[#f3f6f8]">
                  <div className="relative h-32 bg-[linear-gradient(120deg,#173653,#3977a5_52%,#c4dced)]">
                    <div className="absolute inset-0 bg-[radial-gradient(70%_90%_at_78%_20%,rgba(255,255,255,0.45),transparent_60%)]" />
                    <span className="absolute left-5 top-5 font-mono text-[9px] uppercase tracking-[0.24em] text-white/75">
                      LinkedIn · {site.professionalName}
                    </span>
                  </div>
                  <div className="px-5 pb-6">
                    <div className="-mt-11 flex items-end justify-between">
                      <img
                        src={site.portrait}
                        alt={site.portraitAlt}
                        className="h-[5.5rem] w-[5.5rem] rounded-full border-4 border-[#f3f6f8] bg-white object-cover shadow-lg"
                      />
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open Abhishek Kumar's LinkedIn profile"
                        className="mb-2 flex h-11 w-11 items-center justify-center rounded-full border border-[#0a66c2]/20 bg-white text-[#0a66c2] transition-colors hover:bg-[#e8f2fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a66c2]"
                      >
                        <ArrowUpRight className="h-5 w-5" />
                      </a>
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#17212b]">
                      {site.professionalName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#34495e]">
                      Creative Developer · UI/UX Designer · Product Builder
                    </p>
                    <p className="mt-3 text-[11px] text-[#52677a]">
                      {site.educationCard.level}, B.Tech CSE
                    </p>
                    <p className="mt-1 text-[11px] text-[#52677a]">
                      {site.educationCard.university} · {site.location}
                    </p>
                    <div className="mt-5 border-t border-[#d9e1e8] pt-4">
                      <p className="font-mono text-[8px] uppercase tracking-[0.15em] text-[#657786]">
                        Portfolio-built profile card · not a LinkedIn screenshot
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,0.2)_48%,transparent_60%)]"
                  />
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
