import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Check, Info, X } from 'lucide-react'
import { Button3D } from '../components/ui/Button3D'
import { PremiumGlassBanner } from '../components/ui/PremiumGlassBanner'
import { MonogramMark } from '../components/ui/MonogramMark'
import { Reveal } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SmartImage } from '../components/ui/SmartImage'
import { StatusPill } from '../components/ui/StatusPill'
import { has, labProjects, projects, STATUS_LABEL } from '../config/site'
import type { Project, ProjectStatus } from '../config/site'

type Accent = Project['accent']

const ACCENT: Record<Accent, { hex: string; rgb: string }> = {
  ice: { hex: '#77BFFF', rgb: '119, 191, 255' },
  gold: { hex: '#CBB58B', rgb: '203, 181, 139' },
  platinum: { hex: '#C7CDD4', rgb: '199, 205, 212' },
}

/** Honest maturity copy — only shown for prototype / concept work. */
const MATURITY_NOTE: Record<ProjectStatus, string> = {
  live: 'A publicly deployed website or product. Features shown here are limited to what is publicly available.',
  prototype:
    'A functional but evolving build. Scope and features may change as it develops.',
  experimental: 'An experimental build exploring an idea, not a finished product.',
  concept:
    'An early-stage exploration, not a shipped product. Nothing here is presented as finished.',
}

const CHART_BARS = [42, 68, 54, 82, 60, 74, 48]

/** Designed, fully DOM/CSS interface mockup — used when no real screenshots exist. */
function DeviceMockup({ accent }: { accent: Accent }) {
  const c = ACCENT[accent]
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[40px] opacity-70 blur-3xl"
        style={{ background: `radial-gradient(60% 60% at 50% 0%, rgba(${c.rgb},0.22), transparent 70%)` }}
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f1217] to-[#08090b] shadow-[0_50px_130px_-50px_rgba(0,0,0,0.95)]">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-white/[0.08] bg-white/[0.02] px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: `rgba(${c.rgb},0.6)` }} />
          <div className="ml-3 hidden h-6 max-w-[220px] flex-1 items-center rounded-md border border-white/[0.08] bg-black/30 px-3 sm:flex">
            <span className="font-mono text-[10px] tracking-wider text-platinum/40">preview — {accent}</span>
          </div>
        </div>

        {/* body */}
        <div className="grid gap-4 p-4 sm:grid-cols-[150px_1fr] sm:gap-5 sm:p-6">
          {/* sidebar */}
          <div aria-hidden className="hidden flex-col gap-3 sm:flex">
            <span className="h-7 w-7 rounded-lg" style={{ backgroundColor: `rgba(${c.rgb},0.25)` }} />
            {[80, 62, 70, 48, 66].map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-white/10" />
                <span className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>

          {/* main */}
          <div aria-hidden className="flex flex-col gap-4">
            <div
              className="relative overflow-hidden rounded-xl border border-white/[0.08] p-5"
              style={{ background: `linear-gradient(135deg, rgba(${c.rgb},0.16), rgba(255,255,255,0.02) 60%)` }}
            >
              <span className="block h-3 w-1/3 rounded-full bg-white/20" />
              <span className="mt-3 block h-2 w-2/3 rounded-full bg-white/10" />
              <span className="mt-2 block h-2 w-1/2 rounded-full bg-white/10" />
              <span
                className="mt-5 inline-block rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: c.hex, color: '#08090b' }}
              >
                Action
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-lg border border-white/[0.08] bg-white/[0.02] p-3">
                  <span className="block h-2 w-2/3 rounded-full bg-white/15" />
                  <span
                    className="mt-2 block h-4 w-1/2 rounded-full"
                    style={{ backgroundColor: `rgba(${c.rgb},0.35)` }}
                  />
                </div>
              ))}
            </div>

            <div
              className="flex items-end gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] p-4"
              style={{ height: '96px' }}
            >
              {CHART_BARS.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i % 2 === 0 ? `rgba(${c.rgb},0.55)` : 'rgba(255,255,255,0.12)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectNotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <MonogramMark className="h-12 w-12" />
      <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.4em] text-ice/70">Project</div>
      <h1 className="metal-text mt-3 font-display text-[clamp(2rem,8vw,5rem)] font-semibold leading-none">
        Not found.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-platinum/60">
        That project isn't part of this portfolio. Let's take you back to the work that is.
      </p>
      <div className="mt-8">
        <Button3D variant="metal" to="/">
          Back to portfolio
        </Button3D>
      </div>
    </section>
  )
}

export function CaseStudy() {
  const { projectId } = useParams()
  const [active, setActive] = useState<number | null>(null)

  const all = useMemo(() => [...projects, ...labProjects], [])
  const project = useMemo(() => all.find((p) => p.id === projectId), [all, projectId])

  useEffect(() => {
    if (active === null) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  if (!project) return <ProjectNotFound />

  const accent = ACCENT[project.accent]
  const links = project.links.filter((l) => has(l.url))
  const index = all.findIndex((p) => p.id === project.id)
  const next = all[(index + 1) % all.length]
  const isMature = project.status === 'prototype' || project.status === 'concept'
  const lightboxSrc = active !== null ? project.gallery[active] : undefined

  return (
    <div className="relative overflow-hidden">
      {/* ambient accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[80vh]"
        style={{ background: `radial-gradient(60% 55% at 72% 0%, rgba(${accent.rgb},0.12), transparent 68%)` }}
      />

      <div className="relative mx-auto max-w-8xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <Reveal variant="fade">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-platinum/60 transition-colors hover:text-pearl"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to portfolio
          </Link>
        </Reveal>

        {/* hero header */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-platinum/55">
              {project.category}
            </span>
            <StatusPill status={project.status} />
          </div>

          <h1 className="mt-5 font-display text-[clamp(2.6rem,8vw,6.5rem)] font-semibold leading-[0.92]">
            <Reveal variant="mask">
              <span className="metal-text">{project.title}</span>
            </Reveal>
          </h1>

          {has(project.subtitle) && (
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.24em]" style={{ color: accent.hex }}>
              {project.subtitle}
            </p>
          )}

          <Reveal variant="fade" delay={0.1}>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-platinum/70 sm:text-lg">
              {project.summary}
            </p>
          </Reveal>
          {project.role && (
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.025] px-4 py-2 text-xs text-platinum/70">
              <span className="h-1.5 w-1.5 rounded-full bg-ice" />
              Role: {project.role}
            </p>
          )}
        </header>

        {/* maturity honesty note */}
        {isMature && (
          <Reveal variant="fade" delay={0.12} className="mt-8">
            <PremiumGlassBanner surfaceClassName="flex items-start gap-3 p-4 sm:p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: accent.hex }} />
              <p className="text-sm leading-relaxed text-platinum/75">
                <span className="font-display font-semibold text-pearl">{STATUS_LABEL[project.status]}.</span>{' '}
                {MATURITY_NOTE[project.status]}
              </p>
            </PremiumGlassBanner>
          </Reveal>
        )}

        {/* device showcase */}
        <section className="mt-16">
          {project.gallery.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.gallery.map((src, i) => (
                  <button
                    key={`${src}-${i}`}
                    type="button"
                    onClick={() => setActive(i)}
                    className="group overflow-hidden rounded-2xl border border-white/10"
                    aria-label={`Expand screenshot ${i + 1} of ${project.title}`}
                  >
                    <SmartImage
                      src={src}
                      alt={`${project.title} — screenshot ${i + 1}`}
                      className="aspect-[16/10] w-full transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
                    />
                  </button>
                ))}
              </div>
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/40">
                Select a frame to expand
              </p>
            </>
          ) : (
            <div className="mx-auto max-w-4xl">
              <DeviceMockup accent={project.accent} />
              <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/40">
                Illustrative interface — no verified screenshot available
              </p>
            </div>
          )}
        </section>

        {/* body */}
        <div className="mt-24 space-y-20">
          <section>
            <SectionHeading
              index="01"
              eyebrow="Product vision"
              title="What it is"
              description={project.description}
            />
          </section>

          {project.problem && (
            <section>
              <SectionHeading index="02" eyebrow="Problem" title="The need behind the idea" description={project.problem} />
            </section>
          )}

          {project.solution && (
            <section>
              <SectionHeading index="03" eyebrow="Solution" title="A practical response" description={project.solution} />
            </section>
          )}

          <section>
            <SectionHeading index="04" eyebrow="Key features" title="What it does" />
            <Reveal variant="fade" delay={0.05} className="mt-8">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: `rgba(${accent.rgb},0.4)`,
                        backgroundColor: `rgba(${accent.rgb},0.1)`,
                      }}
                    >
                      <Check className="h-3 w-3" style={{ color: accent.hex }} />
                    </span>
                    <span className="text-sm leading-relaxed text-platinum/80">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </section>

          {project.experience && (
            <section>
              <SectionHeading
                index="05"
                eyebrow="User experience"
                title="Designed around the task"
                description={project.experience}
              />
            </section>
          )}

          {project.journeyNote && (
            <section>
              <SectionHeading
                index="06"
                eyebrow="Development journey"
                title="Built through iteration"
                description={project.journeyNote}
              />
            </section>
          )}

          <section>
            <SectionHeading index="07" eyebrow="Stack" title="Tech & Focus" />
            <Reveal variant="fade" delay={0.05}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.12] bg-white/[0.03] px-4 py-2 text-xs font-medium tracking-wide text-platinum/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          </section>

          {project.future && (
            <section>
              <SectionHeading
                index="08"
                eyebrow="Future scalability"
                title="Where it can grow"
                description={project.future}
              />
            </section>
          )}

          <section>
            <SectionHeading index="09" eyebrow="Links" title="Explore the product" />
            {links.length > 0 ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {links.map((link) => (
                  <Button3D key={link.label} variant="glass" href={link.url}>
                    {link.label}
                  </Button3D>
                ))}
              </div>
            ) : (
              <Reveal variant="fade" delay={0.05}>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.24em] text-platinum/40">
                  Public links are added as they become available.
                </p>
              </Reveal>
            )}
          </section>
        </div>

        {/* next / CTA */}
        <section className="mt-24">
          <PremiumGlassBanner className="overflow-hidden" surfaceClassName="p-8 sm:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl"
              style={{ background: `radial-gradient(closest-side, rgba(${accent.rgb},0.18), transparent)` }}
            />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-md">
                <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-platinum/50">
                  Next project
                </span>
                <h2 className="mt-3 font-display text-3xl font-medium text-pearl sm:text-4xl">
                  {next.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-platinum/65">{next.summary}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button3D variant="metal" to={`/work/${next.id}`}>
                  View {next.title}
                </Button3D>
                <Button3D variant="ghost" to="/">
                  Explore more work
                </Button3D>
              </div>
            </div>
          </PremiumGlassBanner>
        </section>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {lightboxSrc && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} — expanded preview`}
            onClick={() => setActive(null)}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close preview"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full glass text-pearl"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/[0.12]"
            >
              <SmartImage
                src={lightboxSrc}
                alt={`${project.title} — expanded preview`}
                fit="contain"
                loading="eager"
                className="h-[80vh] w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
