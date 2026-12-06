import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import {
  AlertTriangle,
  Check,
  CloudRain,
  Languages,
  Map as MapIcon,
  MapPin,
  Scale,
  Sparkles,
  Sprout,
  TrendingUp,
} from 'lucide-react'
import { Button3D } from '../ui/Button3D'
import { DeviceFrame } from '../ui/DeviceFrame'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { Reveal } from '../ui/Reveal'
import { StatusPill } from '../ui/StatusPill'
import { projects, has } from '../../config/site'

const FEATURE_ICONS = [
  Sparkles,
  MapIcon,
  MapPin,
  AlertTriangle,
  CloudRain,
  Sprout,
  TrendingUp,
  Scale,
  Languages,
]

/** conceptual capability strip — labelled as a visual, never as live data */
const CONCEPT_STRIP = [
  'Weather monitoring',
  'Mandi price information',
  'Flood risk mapping',
  'Crop recommendations',
]

/**
 * KRISHAK — dedicated premium project showcase.
 * Real prototype screenshots inside floating glass device mockups, set in a
 * green-and-gold agricultural environment with animated field contours and
 * geospatial map lines. Conceptual visuals are labelled as such.
 */
export function KrishakShowcase() {
  const project = projects.find((p) => p.id === 'krishak')
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yBrowser = useTransform(scrollYProgress, [0, 1], [34, -34])
  const yPhone = useTransform(scrollYProgress, [0, 1], [64, -46])

  if (!project) return null

  const features = project.highlights
  const links = project.links.filter((l) => has(l.url))
  const desktopShot = project.gallery[0]
  const mobileShot = project.gallery[1] ?? project.gallery[0]

  return (
    <section id="krishak" ref={ref} className="relative scroll-mt-28">
      <PremiumGlassBanner
        accent="gold"
        className="overflow-hidden"
        surfaceClassName="relative p-6 sm:p-9 lg:p-12"
      >
        {/* ---------- agricultural environment ---------- */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(74,190,128,0.20),transparent_66%)] blur-[80px]" />
          <div className="absolute -right-24 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(203,181,139,0.18),transparent_66%)] blur-[80px]" />
          {/* geospatial map grid */}
          <div className="absolute inset-0 opacity-[0.5] [background:linear-gradient(0deg,rgba(119,191,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(119,191,255,0.07)_1px,transparent_1px)] [background-size:34px_34px] [mask-image:radial-gradient(120%_110%_at_50%_40%,#000_35%,transparent_78%)]" />
          {/* animated field contours */}
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="krishak-contour" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6ee7a8" stopOpacity="0" />
                <stop offset="50%" stopColor="#6ee7a8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#CBB58B" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0, 1, 2, 3].map((i) => (
              <motion.path
                key={i}
                d={`M -60 ${110 + i * 74} C 170 ${46 + i * 74}, 330 ${188 + i * 74}, 470 ${112 + i * 74} S 742 ${52 + i * 74}, 860 ${140 + i * 74}`}
                fill="none"
                stroke="url(#krishak-contour)"
                strokeWidth="1.3"
                initial={reduced ? { pathLength: 1, opacity: 0.5 } : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.55 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 2.6, delay: i * 0.22, ease: 'easeInOut' }}
              />
            ))}
          </svg>
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1.02fr_1fr] lg:items-center">
          {/* ---------- copy ---------- */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold/80">
                Featured Project
              </span>
              <StatusPill status={project.status} />
            </div>

            <h3 className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] font-semibold leading-[0.94] tracking-[-0.03em]">
              <span className="metal-text">{project.title}</span>
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.34em] text-gold/70">
              खेत · मौसम · मंडी
            </p>

            <p className="mt-5 max-w-xl text-pretty text-lg font-light leading-snug text-pearl/90 sm:text-xl">
              Intelligent Technology for the Future of Indian Agriculture.
            </p>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-ice/75">
              {project.category}
            </div>

            <p className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-platinum/70 sm:text-base">
              {project.summary}
            </p>

            <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {features.map((feature, i) => {
                const Icon = FEATURE_ICONS[i] ?? Check
                return (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-snug text-platinum/80"
                  >
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border border-emerald-300/25 bg-emerald-400/10 text-emerald-300">
                      <Icon className="h-3 w-3" strokeWidth={1.8} />
                    </span>
                    <span>{feature}</span>
                  </li>
                )
              })}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button3D to={`/work/${project.id}`}>Explore Case Study</Button3D>
              {links.map((l) => (
                <Button3D key={l.label} href={l.url} variant="ghost">
                  {l.label}
                </Button3D>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/40">
              Development status: working prototype · demo data labelled
            </p>
          </div>

          {/* ---------- visual presentation ---------- */}
          <div className="relative pb-12 sm:pb-16 lg:pb-2">
            <motion.div
              style={reduced ? undefined : { y: yBrowser }}
              className="relative z-10"
            >
              <DeviceFrame kind="browser" accent="gold" url="krishak · prototype">
                <div className="absolute inset-0 overflow-hidden bg-ink-800">
                  <img
                    src={desktopShot}
                    alt="Krishak prototype — real interface screenshot"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-pearl/85 backdrop-blur">
                    Live prototype screenshot
                  </span>
                </div>
              </DeviceFrame>
            </motion.div>

            {/* floating smartphone mockup — real mobile screenshot */}
            <motion.div
              style={reduced ? undefined : { y: yPhone }}
              className="absolute -bottom-1 left-0 z-20 w-[32%] max-w-[132px] sm:max-w-[152px] lg:-bottom-6"
            >
              <PhoneMock src={mobileShot} />
            </motion.div>

            {/* conceptual capability strip — clearly labelled */}
            <div className="absolute -right-1 top-4 z-30 hidden w-[47%] max-w-[216px] rounded-2xl border border-white/10 bg-black/55 p-3.5 backdrop-blur-lg lg:block">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-gold/85">
                Conceptual visual
              </span>
              <ul className="mt-2.5 space-y-1.5">
                {CONCEPT_STRIP.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[11px] text-platinum/75">
                    <span className="h-1 w-1 rounded-full bg-emerald-300/80" />
                    {item}
                  </li>
                ))}
              </ul>
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/70 to-transparent"
                animate={reduced ? undefined : { y: [0, 66, 0], opacity: [0, 0.9, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </div>
      </PremiumGlassBanner>

      {/* concept vs. real explainer */}
      <Reveal variant="fade">
        <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/40">
          Real prototype screenshots · conceptual visuals labelled separately
        </p>
      </Reveal>
    </section>
  )
}

/** bespoke, responsive phone mockup sized to fit the floating composition */
function PhoneMock({ src }: { src?: string }) {
  return (
    <div className="relative">
      <div className="relative rounded-[1.6rem] border border-white/15 bg-[linear-gradient(150deg,#3a4149_0%,#14171c_38%,#0b0d11_100%)] p-[6px] shadow-[0_40px_90px_-32px_rgba(0,0,0,0.95)]">
        <div className="absolute inset-0 rounded-[1.6rem] bg-gradient-to-b from-white/15 via-transparent to-transparent opacity-60" />
        <div className="relative aspect-[9/19] overflow-hidden rounded-[1.25rem] border border-black/60 bg-ink-800">
          <div className="absolute left-1/2 top-1.5 z-20 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
          {src && (
            <img
              src={src}
              alt="Krishak prototype — real mobile screenshot"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
      </div>
      <span className="mt-2 block text-center font-mono text-[8px] uppercase tracking-[0.18em] text-platinum/50">
        Mobile · real screenshot
      </span>
      <div className="pointer-events-none absolute inset-x-4 -bottom-6 h-10 rounded-full bg-[radial-gradient(circle,rgba(203,181,139,0.5),transparent_70%)] blur-2xl" />
    </div>
  )
}
