import { useRef, type CSSProperties } from 'react'
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, MapPin } from 'lucide-react'
import { Button3D } from '../ui/Button3D'
import { SmartImage } from '../ui/SmartImage'
import { SocialIcon } from '../ui/SocialIcon'
import { site } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'

/** "I imagine. I design. I build." — revealed as three beats. */
const ROLODEX = ['I imagine.', 'I design.', 'I build.']

/** "Abhishek." split into glyphs for the sculpted liquid-glass name. */
const NAME_CHARS = Array.from(site.heroNameLine)

export function Hero({ introReady = true }: { introReady?: boolean }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const revealed = introReady
  const revealAttr = revealed ? 'true' : 'false'

  // scroll gently tilts and relights the glass sculpture — never cursor driven
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const nameRotate = useTransform(scrollYProgress, [0, 1], [0, 7])
  const nameLift = useTransform(scrollYProgress, [0, 1], [0, 22])
  const nameLight = useTransform(scrollYProgress, [0, 1], [1, 0.84])
  const nameFilter = useMotionTemplate`brightness(${nameLight})`

  const profileLinks = site.socials.filter(
    (social) => (social.id === 'linkedin' || social.id === 'github') && social.url,
  )

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="top" ref={sectionRef} className="relative min-h-[100svh] w-full overflow-hidden">
      {/* SVG goo filter — molten-glass formation for the name */}
      <svg aria-hidden className="pointer-events-none absolute h-0 w-0">
        <defs>
          <filter id="lq-goo" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="lq-blur" />
            <feColorMatrix
              in="lq-blur"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -8"
              result="lq-goo"
            />
            <feBlend in="SourceGraphic" in2="lq-goo" />
          </filter>
        </defs>
      </svg>

      {/* cinematic studio stage — scroll & viewport driven, never cursor driven */}
      <div className="cine-stage" aria-hidden>
        <div className="cine-spot" style={{ '--spot-y': '42vh' } as CSSProperties} />
        <div className="cine-beam left-[6%]" />
        <div className="cine-beam right-[10%] hidden scale-x-[-1] lg:block" />
      </div>

      {/* legibility scrims over the persistent 3D background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_74%_42%,rgba(119,191,255,0.12),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,11,0.88)_0%,rgba(8,9,11,0.62)_46%,rgba(8,9,11,0.24)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,11,0.12),rgba(8,9,11,0.74))]" />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-8xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="min-w-0">
            {/* status */}
            <motion.div
              {...rise(0.2)}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full glass edge-light px-4 py-2"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ice opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ice" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.26em] text-platinum/80">
                {site.statusLine}
              </span>
            </motion.div>

            {/* greeting */}
            <motion.div
              {...rise(0.32)}
              className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.34em] text-platinum/60 sm:text-[11px]"
            >
              <span className="h-px w-8 bg-gradient-to-r from-gold/80 to-transparent" />
              {site.heroGreeting}
            </motion.div>

            {/* artistic 3D liquid-glass name — molten formation + refraction + chrome sweep */}
            <div className="hero-name-reveal relative" style={{ perspective: '1500px' }}>
              <motion.div
                style={
                  reduced
                    ? undefined
                    : { rotateX: nameRotate, y: nameLift, filter: nameFilter }
                }
                className="origin-left [transform-style:preserve-3d]"
              >
                <span className="hero-name-wrap inline-block" data-revealed={revealAttr}>
                  <h1
                    className="hero-name text-[clamp(2.9rem,12vw,9rem)]"
                    aria-label={site.heroNameLine}
                  >
                    <span className="lq-word" aria-hidden data-revealed={revealAttr}>
                      <span className="lq-molten">
                        {NAME_CHARS.map((ch, i) => (
                          <span
                            key={`lq-m-${i}`}
                            className="lq-letter"
                            style={{ '--lq-i': i } as CSSProperties}
                          >
                            {ch}
                          </span>
                        ))}
                      </span>
                      <span className="lq-glass">
                        {NAME_CHARS.map((ch, i) => (
                          <span
                            key={`lq-g-${i}`}
                            className="lq-letter"
                            data-ch={ch}
                            style={{ '--lq-i': i } as CSSProperties}
                          >
                            {ch}
                          </span>
                        ))}
                      </span>
                    </span>
                  </h1>
                  <span
                    aria-hidden
                    className="hero-name-underline mt-4 block w-full"
                    data-revealed={revealAttr}
                  />
                </span>
              </motion.div>
            </div>

            {/* I imagine. I design. I build. */}
            <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-cormorant text-[clamp(1.4rem,4.4vw,2.5rem)] italic leading-tight text-pearl/95">
              {ROLODEX.map((beat, i) => (
                <motion.span
                  key={beat}
                  initial={{ opacity: 0, y: 16 }}
                  animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                  transition={{ duration: 0.7, delay: 0.72 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {beat}
                </motion.span>
              ))}
            </div>

            {/* supporting tagline */}
            <motion.p
              {...rise(1.02)}
              className="mt-4 max-w-xl text-pretty text-sm tracking-wide text-platinum/75 sm:text-base"
            >
              {site.heroTagline}
            </motion.p>

            {/* animated professional label */}
            <motion.div {...rise(1.14)} className="mt-6">
              <span className="relative inline-flex items-center gap-2.5 rounded-full glass edge-light px-4 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-ice shadow-[0_0_12px_2px_rgba(119,191,255,0.85)]" />
                <span className="relative inline-block font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/85 sm:text-[11px]">
                  {site.heroLabel}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 animate-shimmer bg-metal-sweep bg-[length:220%_100%] bg-clip-text text-transparent"
                  >
                    {site.heroLabel}
                  </span>
                </span>
              </span>
            </motion.div>

            {/* description */}
            <motion.p
              {...rise(1.26)}
              className="mt-7 max-w-xl text-pretty text-sm leading-relaxed text-platinum/85 sm:text-base"
            >
              {site.heroDescription}
            </motion.p>

            <motion.div {...rise(1.34)} className="mt-5 inline-flex items-center gap-2 text-xs text-platinum/75">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              Based in Patna, India
            </motion.div>

            <motion.div {...rise(1.42)} className="mt-9 flex flex-wrap gap-3">
              <Button3D variant="metal" size="lg" onClick={() => scrollToSection('#work')}>
                Explore My Work
              </Button3D>
              <Button3D variant="glass" size="lg" onClick={() => scrollToSection('#contact')}>
                Let’s Connect
              </Button3D>
              <Button3D
                variant="ghost"
                size="lg"
                href={`https://github.com/${site.githubUsername}`}
              >
                View GitHub
              </Button3D>
            </motion.div>
          </div>

          {/* premium profile card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 34, rotateY: -5 }}
            animate={
              revealed
                ? { opacity: 1, scale: 1, y: 0, rotateY: 0 }
                : { opacity: 0, scale: 0.94, y: 34, rotateY: -5 }
            }
            transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1000 mx-auto w-full max-w-[390px] lg:max-w-[440px]"
          >
            <div
              className={`relative isolate ${
                revealed && !reduced ? 'animate-[identity-card-float_6s_ease-in-out_infinite]' : ''
              }`}
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-8 -z-10 rounded-[48px] blur-3xl"
                style={{
                  background:
                    'radial-gradient(190px circle at 50% 35%, rgba(119,191,255,0.22), transparent 72%)',
                }}
              />
              {/* rotating studio rim-light */}
              {!reduced && (
                <span
                  aria-hidden
                  className="identity-card-rim pointer-events-none absolute -inset-[3px] -z-[1]"
                />
              )}
              <div
                data-revealed={revealAttr}
                className="identity-card-shell relative z-10 rounded-[32px] p-[1.5px]"
              >
                <div className="identity-card-surface relative overflow-hidden rounded-[30px]">
                  <div className="relative aspect-square overflow-hidden bg-[#f5f6f7]">
                    <SmartImage
                      src={site.portrait || undefined}
                      alt={site.portraitAlt}
                      label={site.name}
                      loading="eager"
                      fit="contain"
                      imgClassName="object-contain"
                      className="h-full w-full bg-[#f5f6f7]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] opacity-80"
                      style={{
                        background:
                          'radial-gradient(180px circle at 50% 100%, rgba(235,248,255,0.24), transparent 75%)',
                        maskImage: 'linear-gradient(to top, black, transparent)',
                      }}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/35 to-transparent" />
                    <span className="absolute bottom-3 left-4 rounded-full border border-white/70 bg-white/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#444b54] shadow-sm backdrop-blur">
                      Patna, India
                    </span>
                  </div>

                  <div className="relative border-t border-white/15 bg-[linear-gradient(145deg,rgba(28,34,42,0.96),rgba(10,13,18,0.94))] px-5 pb-5 pt-4 sm:px-6">
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-70"
                      style={{
                        background:
                          'radial-gradient(190px circle at 50% 30%, rgba(119,191,255,0.15), transparent 72%)',
                      }}
                    />
                    <div className="relative">
                      <p className="font-display text-xl font-semibold tracking-wide text-pearl sm:text-2xl">
                        {site.name}
                      </p>
                      <p className="mt-1 text-xs font-medium text-ice sm:text-sm">
                        Creative Developer &amp; UI/UX Designer
                      </p>
                      <p className="mt-2 text-[11px] text-platinum/80 sm:text-xs">
                        B.Tech CSE | {site.educationCard.university}
                      </p>
                      <p className="mt-1 text-[11px] text-platinum/70 sm:text-xs">
                        AI &amp; Cloud Enthusiast
                      </p>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                        <span
                          data-revealed={revealAttr}
                          className="signature-draw font-[Allura] text-3xl leading-none text-platinum drop-shadow-[0_1px_5px_rgba(255,255,255,0.25)]"
                        >
                          Abhishek Jha
                        </span>
                        <div className="flex items-center gap-2">
                          {profileLinks.map((social) => (
                            <a
                              key={social.id}
                              href={social.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open Abhishek Jha on ${social.label}`}
                              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-platinum transition-colors hover:border-ice/50 hover:bg-ice/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice"
                            >
                              <SocialIcon id={social.id} className="h-4 w-4" />
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.button
          onClick={() => scrollToSection('#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-14 flex min-h-11 w-fit items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-platinum/50 transition-colors hover:text-pearl"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15">
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
          Scroll to explore
        </motion.button>
      </div>
    </section>
  )
}
