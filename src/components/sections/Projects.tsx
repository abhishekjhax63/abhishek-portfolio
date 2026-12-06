import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Check, FlaskConical, Layers } from 'lucide-react'
import { Button3D } from '../ui/Button3D'
import { DeviceFrame } from '../ui/DeviceFrame'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { StatusPill } from '../ui/StatusPill'
import { projects, labProjects, has, type Project } from '../../config/site'
import { cn } from '../../lib/utils'

/* ---------------- designed interface previews (no fabricated screenshots) ---------------- */

function ScreenLabel({ children }: { children: string }) {
  return (
    <span className="absolute right-3 top-3 z-10 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-platinum/60">
      {children}
    </span>
  )
}

function AwsScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0a0d12] text-left">
      <ScreenLabel>Interface preview</ScreenLabel>
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2.5">
        <span className="font-display text-[11px] font-semibold text-pearl">Student Builder Group</span>
        <div className="hidden gap-3 text-[8px] uppercase tracking-[0.18em] text-platinum/50 sm:flex">
          <span className="text-ice">Community</span>
          <span>Learning</span>
          <span>Events</span>
        </div>
        <span className="rounded-full bg-ice/15 px-2.5 py-1 text-[8px] uppercase tracking-wider text-ice">
          Explore
        </span>
      </div>
      <div className="grid flex-1 grid-cols-1 gap-3 p-4 sm:grid-cols-3">
        <div className="sm:col-span-2 space-y-2">
          <div className="rounded-lg border border-white/[0.07] bg-[linear-gradient(120deg,rgba(119,191,255,0.14),transparent)] p-3">
            <div className="font-display text-[10px] text-pearl">Don’t just learn the future. Build it.</div>
            <div className="mt-1 h-2 w-2/3 rounded-full bg-white/10" />
            <div className="mt-2 flex gap-1.5">
              <span className="rounded-full bg-ice/20 px-2 py-0.5 text-[7px] text-ice">Cloud learning</span>
              <span className="rounded-full bg-white/5 px-2 py-0.5 text-[7px] text-platinum/60">
                Cloud
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map((i) => (
              <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/[0.06]" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
            <div className="text-[8px] uppercase tracking-wider text-platinum/50">Builder stories</div>
            <div className="mt-2 h-1.5 w-4/5 rounded-full bg-white/10" />
            <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-white/[0.06]" />
          </div>
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
            <div className="text-[8px] uppercase tracking-wider text-platinum/50">Student suggestions</div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-full rounded-full bg-white/[0.08]" />
              <div className="h-2 w-2/3 rounded-full bg-white/[0.06]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const tools = ['Passport Photo', 'Photo & Print', 'Marriage Biodata', 'Invitation Cards', 'PDF & Images', 'Public Services']

function FormshalaScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[linear-gradient(180deg,#12100c,#0a0a0a)] pt-9">
      <ScreenLabel>Interface preview</ScreenLabel>
      <div className="px-4">
        <div className="font-display text-sm font-semibold text-pearl">Formshala</div>
        <div className="text-[8px] uppercase tracking-[0.22em] text-gold/70">
          Everyday tools, simplified
        </div>
      </div>
      <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5 px-4">
        {tools.map((t, i) => (
          <div
            key={t}
            className={cn(
              'flex flex-col justify-between rounded-xl border p-2.5',
              i === 0
                ? 'border-gold/35 bg-gold/10'
                : 'border-white/[0.08] bg-white/[0.03]',
            )}
          >
            <span className="h-5 w-5 rounded-md bg-gradient-to-br from-gold/60 to-gold/10" />
            <span className="mt-2 text-[8px] leading-tight text-platinum/75">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-around border-t border-white/[0.06] px-4 py-3">
        {['Home', 'Tools', 'Saved', 'Me'].map((n, i) => (
          <span
            key={n}
            className={cn('text-[7px] uppercase tracking-wider', i === 1 ? 'text-gold' : 'text-platinum/40')}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  )
}

function KrishakScreen() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0a0f0a] pt-9">
      <ScreenLabel>Interface preview</ScreenLabel>
      <div className="px-4">
        <div className="font-display text-sm font-semibold text-pearl">Krishak</div>
        <div className="text-[8px] uppercase tracking-[0.22em] text-ice/70">
          खेत · मौसम · मंडी
        </div>
      </div>
      {/* map */}
      <div className="relative mt-3 flex-1 overflow-hidden border-y border-white/[0.06] bg-[radial-gradient(120%_120%_at_50%_0%,#0f2417_0%,#08120c_100%)]">
        <div className="absolute inset-0 opacity-40 [background:linear-gradient(0deg,rgba(119,191,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(119,191,255,0.12)_1px,transparent_1px)] [background-size:22px_22px]" />
        <svg viewBox="0 0 200 160" className="absolute inset-0 h-full w-full">
          <polygon points="28,40 92,26 110,74 52,96" fill="rgba(119,191,255,0.18)" stroke="#77BFFF" strokeWidth="1" />
          <polygon points="110,74 168,58 180,108 122,120" fill="rgba(203,181,139,0.16)" stroke="#CBB58B" strokeWidth="1" />
          <circle cx="70" cy="62" r="3" fill="#77BFFF" />
          <circle cx="146" cy="92" r="3" fill="#CBB58B" />
        </svg>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {['Weather', 'Mandi Prices', 'Flood Risk'].map((c, i) => (
            <span
              key={c}
              className="rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[7px] uppercase tracking-wider text-platinum/70 backdrop-blur"
              style={{ borderColor: i === 2 ? 'rgba(203,181,139,0.4)' : undefined }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 py-3">
        <div className="h-8 flex-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 text-[8px] leading-8 text-platinum/40">
          Ask about your crop…
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ice/20 text-ice">
          <FlaskConical className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  )
}

function ScreenFor({ id }: { id: string }) {
  if (id === 'aws-builder-group') return <AwsScreen />
  if (id === 'formshala') return <FormshalaScreen />
  return <KrishakScreen />
}

/** Real, verified website screenshot when available — otherwise the designed preview. */
function DeviceScreen({ project, kind }: { project: Project; kind: 'browser' | 'phone' }) {
  const shot = kind === 'phone' ? project.gallery[1] ?? project.gallery[0] : project.gallery[0]
  if (shot) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-ink-800">
        <img
          src={shot}
          alt={`${project.title} — live website screenshot`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
        <span className="absolute right-3 top-3 z-10 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-pearl/80 backdrop-blur">
          Live website
        </span>
      </div>
    )
  }
  return <ScreenFor id={project.id} />
}

/* ---------------- featured project block ---------------- */
function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const flip = index % 2 === 1
  const dir = flip ? -1 : 1
  const isBrowser = project.id === 'aws-builder-group' || project.id === 'formshala'

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [dir * 18, 0, dir * -12])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -6])
  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  const links = project.links.filter((l) => has(l.url))

  return (
    <div ref={ref} className="grid items-center gap-12 lg:grid-cols-12">
      {/* text */}
      <div className={cn('lg:col-span-5', flip ? 'lg:order-2 lg:col-start-8' : 'lg:order-1')}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.3em] text-ice/70">
            {String(index + 1).padStart(2, '0')}
          </span>
          <StatusPill status={project.status} />
        </div>
        <h3 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.02]">
          <span className="metal-text">{project.title}</span>
          {project.subtitle && (
            <span className="ml-2 text-platinum/50">{project.subtitle}</span>
          )}
        </h3>
        <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-platinum/45">
          {project.category}
        </div>
        <p className="mt-5 text-pretty text-sm leading-relaxed text-platinum/70 sm:text-base">
          {project.summary}
        </p>

        <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {project.highlights.slice(0, 6).map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm text-platinum/75">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-ice" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button3D to={`/work/${project.id}`}>Explore Case Study</Button3D>
          {links.map((l) => (
            <Button3D key={l.label} href={l.url} variant="ghost">
              {l.label}
            </Button3D>
          ))}
        </div>
      </div>

      {/* device */}
      <div
        className={cn(
          'perspective-1000 lg:col-span-6',
          flip ? 'lg:order-1 lg:col-start-1' : 'lg:order-2 lg:col-start-7',
        )}
      >
        <motion.div
          style={reduced ? undefined : { rotateY, rotateX, y }}
          className="preserve-3d"
        >
          <DeviceFrame
            kind={isBrowser ? 'browser' : 'phone'}
            accent={project.accent}
            url={`${project.id.replace(/-/g, '')}.preview`}
          >
            <DeviceScreen project={project} kind={isBrowser ? 'browser' : 'phone'} />
          </DeviceFrame>
        </motion.div>
      </div>
    </div>
  )
}

/* ---------------- innovation lab ---------------- */
function LabCard({ project, i }: { project: Project; i: number }) {
  return (
    <Reveal variant="fade" delay={i * 0.05}>
      <PremiumGlassBanner
        as="article"
        className="h-full"
        surfaceClassName="h-full"
        accent={project.accent}
      >
        <Link
          to={`/work/${project.id}`}
          className="group flex h-full flex-col justify-between p-6 transition-transform duration-500 hover:-translate-y-1"
        >
          <div className="flex items-start justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ice">
              <Layers className="h-5 w-5" />
            </span>
            <StatusPill status={project.status} />
          </div>
          <div className="mt-10">
            <h4 className="font-display text-xl font-semibold text-pearl">{project.title}</h4>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-platinum/45">
              {project.category}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-platinum/60">{project.summary}</p>
          </div>
        </Link>
      </PremiumGlassBanner>
    </Reveal>
  )
}

export function Projects() {
  return (
    <section id="work" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-8xl px-5 sm:px-8">
        <SectionHeading
          index="09"
          eyebrow="Featured Work"
          title="From Ideas to Impact."
          description="Products and prototypes built to solve real problems — presented the way they deserve."
        />

        <div className="mt-20 space-y-28 sm:space-y-36">
          {projects.map((project, i) => (
            <ProjectBlock key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* innovation lab */}
        <div id="lab" className="mt-36">
          <SectionHeading
            index="13"
            eyebrow="The Innovation Lab"
            title="Beyond the Ordinary."
            description="Experiments and product concepts spanning agriculture, computer vision, safety, digital services and the creator economy."
          />
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {labProjects.map((project, i) => (
              <LabCard key={project.id} project={project} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
