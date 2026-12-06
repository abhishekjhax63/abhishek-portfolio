import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDown, MapPin } from 'lucide-react'
import { Button3D } from '../ui/Button3D'
import { SmartImage } from '../ui/SmartImage'
import { SocialIcon } from '../ui/SocialIcon'
import { site } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'

function AnimatedTitle({ introReady }: { introReady: boolean }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (!introReady) return
    const id = setInterval(() => setI((v) => (v + 1) % site.animatedTitles.length), 2400)
    return () => clearInterval(id)
  }, [introReady])
  return (
    <div className="relative h-6 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={introReady ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
          exit={{ y: '-110%', opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-mono text-[11px] uppercase tracking-[0.42em] text-ice/80 sm:text-xs"
        >
          {site.animatedTitles[i]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function Hero({ introReady = true }: { introReady?: boolean }) {
  const reduced = useReducedMotion()
  const profileLinks = site.socials.filter(
    (social) => (social.id === 'linkedin' || social.id === 'github') && social.url,
  )

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* legibility scrims over the persistent 3D background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_70%_at_74%_42%,rgba(119,191,255,0.12),transparent_72%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,11,0.86)_0%,rgba(8,9,11,0.6)_46%,rgba(8,9,11,0.26)_100%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,11,0.12),rgba(8,9,11,0.72))]" />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-8xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            {/* status */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.7, delay: 0.2 }}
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

            <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.32em] text-platinum/55 sm:text-[11px]">
              <span className="h-px w-7 bg-gold/70" />
              Hey, I’m Abhishek.
            </div>
            <AnimatedTitle introReady={introReady} />

            {/* headline */}
            <h1 className="mt-4 max-w-4xl font-display font-semibold leading-[0.92] tracking-tightest">
              {['Building Ideas', 'Into Digital', 'Reality.'].map((line, idx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="metal-text block text-[clamp(2.15rem,6.25vw,5.35rem)]"
                    initial={{ y: '108%' }}
                    animate={introReady ? { y: '0%' } : { y: '108%' }}
                    transition={{ duration: 1, delay: 0.35 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 1.02 }}
              className="mt-7 max-w-xl text-pretty text-sm leading-relaxed text-platinum/90 sm:text-base"
            >
              {site.brandStatement} <span className="text-pearl">{site.primaryHeadline}</span>
            </motion.p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs text-platinum/75">
              <MapPin className="h-3.5 w-3.5 text-gold" />
              Based in Patna, India
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 1.18 }}
              className="mt-9 flex flex-wrap gap-3"
            >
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

          {/* floating glass identity card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.94, y: 34, rotateY: -5 }}
            animate={
              introReady
                ? { opacity: 1, scale: 1, y: 0, rotateY: 0 }
                : { opacity: 0, scale: 0.94, y: 34, rotateY: -5 }
            }
            transition={{ duration: 1, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1000 mx-auto w-full max-w-[390px] lg:max-w-[440px]"
          >
            <div
              className={`relative isolate ${
                introReady && !reduced ? 'animate-[identity-card-float_6s_ease-in-out_infinite]' : ''
              }`}
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute -inset-8 -z-10 rounded-[48px] blur-3xl"
                style={{
                  background:
                    'radial-gradient(190px circle at 50% 35%, rgba(119,191,255,0.2), transparent 72%)',
                }}
              />
              <div
                data-revealed={introReady}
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
                        <span className="font-[Allura] text-3xl leading-none text-platinum drop-shadow-[0_1px_5px_rgba(255,255,255,0.25)]">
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
                              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-platinum transition-colors hover:border-ice/50 hover:bg-ice/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ice"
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
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-14 flex w-fit items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-platinum/50 transition-colors hover:text-pearl"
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
