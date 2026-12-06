import { useParams, Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import { Button3D } from '../components/ui/Button3D'
import { PremiumGlassBanner } from '../components/ui/PremiumGlassBanner'
import { MonogramMark } from '../components/ui/MonogramMark'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { getDoor } from '../config/doors'
import type { Door, DoorMaterial } from '../config/doors'

type Accent = Door['accent']

const ACCENT: Record<Accent, { hex: string; rgb: string }> = {
  ice: { hex: '#77BFFF', rgb: '119, 191, 255' },
  gold: { hex: '#CBB58B', rgb: '203, 181, 139' },
  platinum: { hex: '#C7CDD4', rgb: '199, 205, 212' },
}

/** CSS-built material personalities — no external assets. */
const MATERIALS: Record<
  DoorMaterial,
  { base: string; sheen: string; brushed?: boolean; dots?: boolean; frosted?: boolean; grain?: boolean }
> = {
  titanium: {
    base: 'linear-gradient(125deg,#2f353d 0%,#8f97a1 22%,#565d66 46%,#a3abb5 68%,#3a4148 100%)',
    sheen: 'rgba(255,255,255,0.4)',
    brushed: true,
  },
  glass: {
    base: 'linear-gradient(140deg, rgba(119,191,255,0.28), rgba(16,19,24,0.5) 55%, rgba(119,191,255,0.14))',
    sheen: 'rgba(255,255,255,0.55)',
    frosted: true,
  },
  server: {
    base: 'linear-gradient(160deg,#0e1116 0%,#171c24 55%,#0a0c10 100%)',
    sheen: 'rgba(119,191,255,0.45)',
    dots: true,
  },
  wood: {
    base: 'linear-gradient(125deg,#3f2c1c 0%,#7c5a3a 42%,#553a25 70%,#8a6845 100%)',
    sheen: 'rgba(203,181,139,0.4)',
    grain: true,
  },
  concrete: {
    base: 'linear-gradient(150deg,#262a2f 0%,#3b4149 45%,#20242a 72%,#454b53 100%)',
    sheen: 'rgba(255,255,255,0.2)',
    grain: true,
  },
  chrome: {
    base: 'linear-gradient(115deg,#0c0f13 0%,#c9d1da 20%,#4a525c 38%,#eef2f6 52%,#3a424b 68%,#aab3bd 84%,#0c0f13 100%)',
    sheen: 'rgba(255,255,255,0.65)',
    brushed: true,
  },
}

function MaterialFacade({ door }: { door: Door }) {
  const mat = MATERIALS[door.material]
  const c = ACCENT[door.accent]
  const reduced = useReducedMotion()

  return (
    <div className="perspective-1000 relative mx-auto w-full max-w-sm">
      <div
        aria-hidden
        className="absolute -inset-10 rounded-[48px] blur-3xl"
        style={{ background: `radial-gradient(55% 55% at 50% 25%, rgba(${c.rgb},0.22), transparent 72%)` }}
      />
      <motion.div
        initial={reduced ? false : { y: 30, opacity: 0, rotateY: -8 }}
        animate={reduced ? undefined : { y: 0, opacity: 1, rotateY: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative aspect-[3/4] overflow-hidden rounded-[30px] border border-white/[0.12] shadow-[0_60px_140px_-60px_rgba(0,0,0,0.95)]"
        style={{ background: mat.base }}
      >
        {/* vertical seam */}
        <div aria-hidden className="absolute inset-y-7 left-1/2 w-px -translate-x-1/2 bg-white/[0.12]" />
        {/* brushed metal */}
        {mat.brushed && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.16] [background-image:repeating-linear-gradient(90deg,rgba(255,255,255,0.5)_0px,rgba(255,255,255,0.5)_1px,transparent_1px,transparent_3px)]"
          />
        )}
        {/* grain */}
        {mat.grain && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(90deg,rgba(0,0,0,0.35)_0px,rgba(0,0,0,0.35)_1px,transparent_1px,transparent_4px)]"
          />
        )}
        {/* server lights */}
        {mat.dots && (
          <div
            aria-hidden
            className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgba(119,191,255,0.7)_1px,transparent_1px)] [background-size:18px_18px]"
          />
        )}
        {/* frosted glass */}
        {mat.frosted && <div aria-hidden className="absolute inset-0 backdrop-blur-md" />}
        {/* glare */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{ background: `linear-gradient(118deg, transparent 32%, ${mat.sheen} 48%, transparent 64%)` }}
        />
        {/* top edge highlight */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />
        {/* number */}
        <span className="absolute left-6 top-5 font-display text-[clamp(3rem,10vw,4.5rem)] font-semibold leading-none text-white/[0.12]">
          {door.number}
        </span>
        {/* handle */}
        <div className="absolute right-6 top-1/2 flex -translate-y-1/2 flex-col items-center">
          <div className="h-16 w-2.5 rounded-full bg-gradient-to-b from-white/80 to-white/25 shadow-[0_2px_8px_rgba(0,0,0,0.6)]" />
          <div className="mt-1 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.hex }} />
        </div>
        {/* material label */}
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-6 py-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/70">{door.tagline}</span>
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: `rgba(${c.rgb},0.9)` }} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent"
        />
      </motion.div>
    </div>
  )
}

function DoorNotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <MonogramMark className="h-12 w-12" />
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.4em] text-ice/70">Door</div>
      <h1 className="metal-text mt-3 font-display text-[clamp(2rem,8vw,5rem)] font-semibold leading-none">
        Sealed.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-platinum/60">
        This door doesn't exist — or isn't open yet. Head back to the entrance and choose another.
      </p>
      <div className="mt-8">
        <Button3D variant="metal" to="/">
          Back to the world
        </Button3D>
      </div>
    </section>
  )
}

export function DoorExperience() {
  const { doorId } = useParams()
  const door = doorId ? getDoor(doorId) : undefined

  if (!door) return <DoorNotFound />

  const accent = ACCENT[door.accent]

  return (
    <div className="relative overflow-hidden">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]"
        style={{ background: `radial-gradient(60% 60% at 50% 0%, rgba(${accent.rgb},0.12), transparent 70%)` }}
      />

      <div className="relative mx-auto max-w-8xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <Reveal variant="fade">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-platinum/60 transition-colors hover:text-pearl"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            All doors
          </Link>
        </Reveal>

        {/* full-height opening hero */}
        <section className="mt-8 grid min-h-[calc(100svh-9rem)] items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-platinum/50">Door</span>
              <span className="font-display text-2xl font-semibold" style={{ color: accent.hex }}>
                {door.number}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.6rem,9vw,6rem)] font-semibold leading-[0.9]">
              <Reveal variant="mask">
                <span className="metal-text">{door.title}</span>
              </Reveal>
            </h1>

            <p className="mt-4 font-mono text-xs uppercase tracking-[0.3em]" style={{ color: accent.hex }}>
              {door.tagline}
            </p>

            <Reveal variant="fade" delay={0.1}>
              <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-platinum/70 sm:text-lg">
                {door.description}
              </p>
            </Reveal>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button3D variant="metal" to="/#contact">
                Work with me
              </Button3D>
              <Button3D variant="ghost" to="/">
                Open another door
              </Button3D>
            </div>
          </div>

          <MaterialFacade door={door} />
        </section>

        {/* what I do here */}
        <section className="mt-24">
          <SectionHeading index="01" eyebrow="Focus" title="What I do here" />
          <Reveal variant="fade" delay={0.05} className="mt-8">
            <ol className="grid gap-4 sm:grid-cols-2">
              {door.focus.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
                >
                  <span className="font-mono text-sm" style={{ color: accent.hex }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm leading-relaxed text-platinum/80">{item}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* capabilities */}
        <section className="mt-24">
          <SectionHeading index="02" eyebrow="Skills" title="Capabilities" />
          <Reveal variant="fade" delay={0.05}>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {door.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wide text-platinum/80"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <section className="mt-24">
          <PremiumGlassBanner className="overflow-hidden" surfaceClassName="p-8 sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
              style={{ background: `radial-gradient(closest-side, rgba(${accent.rgb},0.2), transparent)` }}
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-lg">
                <h2 className="font-display text-3xl font-medium text-pearl sm:text-4xl">
                  Explore the rest of the world.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-platinum/65">
                  This door is one part of a larger portfolio. Step back and open another, or get in
                  touch to build something together.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button3D variant="metal" to="/">
                  Open another door
                </Button3D>
                <Button3D variant="ghost" to="/#contact">
                  Get in touch
                </Button3D>
              </div>
            </div>
          </PremiumGlassBanner>
        </section>
      </div>
    </div>
  )
}
