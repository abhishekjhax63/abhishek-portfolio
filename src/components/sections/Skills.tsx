import { Suspense, lazy, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { BrainCircuit } from 'lucide-react'
import { skillGroups } from '../../config/site'
import { techLogos, logoForSkill, type TechLogo } from '../../config/techLogos'
import { isLiteProfile, useDeviceInfo } from '../../lib/useDeviceInfo'
import { useInViewport } from '../../lib/useInViewport'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

/* The neural brain is code-split so three.js never enters the entry graph. */
const BrainStage = lazy(() =>
  import('../three/BrainStage').then((m) => ({ default: m.BrainStage })),
)

type SkillGroup = (typeof skillGroups)[number]
type Skill = SkillGroup['skills'][number]

/** Genuine places a technology has actually been used (never fabricated). */
const TECH_PROJECTS: Record<string, string[]> = {
  c: [],
  html5: ['Formshala', 'AWS Builder Community'],
  css3: ['Formshala', 'AWS Builder Community'],
  javascript: ['Formshala', 'AWS Builder Community'],
  react: ['AWS Builder Community'],
  figma: ['Formshala', 'Krishak'],
  amazonwebservices: ['AWS Builder Community'],
  supabase: ['Krishak'],
  vercel: ['Formshala', 'AWS Builder Community', 'Krishak'],
  'cloud-computing': ['AWS Builder Community', 'Krishak'],
  'artificial-intelligence': ['Krishak', 'VisionCount AI'],
  git: ['Every project repository'],
  github: ['Every project repository'],
  visualstudiocode: ['Every project'],
}

const STAGE_TONE: Record<string, string> = {
  Building: 'border-ice/40 bg-ice/[0.14] text-ice',
  Learning: 'border-gold/40 bg-gold/[0.14] text-gold',
  Exploring: 'border-platinum/30 bg-white/[0.06] text-platinum/80',
}

/** Small monochrome brand mark that takes its brand colour when highlighted. */
function TechMark({
  logo,
  className,
  tinted,
}: {
  logo: TechLogo
  className?: string
  tinted?: boolean
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn('h-full w-full', className)}
      style={{ color: tinted ? logo.color : 'currentColor' }}
    >
      <path d={logo.path} fill="currentColor" />
    </svg>
  )
}

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillGroup>(skillGroups[0])
  const [activeSkillName, setActiveSkillName] = useState<string>(skillGroups[0].skills[0].name)
  const [selectedTech, setSelectedTech] = useState<string | null>(null)
  const [lite] = useState(isLiteProfile)
  const { tier } = useDeviceInfo()
  const reduced = useReducedMotion()
  const { ref, inView } = useInViewport<HTMLDivElement>()

  const use3D = !lite && tier !== 'mobile'

  /** first skill that maps to each technology logo (used to sync both ways) */
  const skillByLogo = useMemo(() => {
    const map = new Map<string, { groupId: string; skill: Skill }>()
    skillGroups.forEach((group) =>
      group.skills.forEach((skill) => {
        const logo = logoForSkill(skill.name)
        if (logo && !map.has(logo.id)) map.set(logo.id, { groupId: group.id, skill })
      }),
    )
    return map
  }, [])

  const activeSkill =
    activeGroup.skills.find((skill) => skill.name === activeSkillName) ?? activeGroup.skills[0]

  /* The detail box follows either a brain selection or a panel selection. */
  const focused = selectedTech
    ? (skillByLogo.get(selectedTech)?.skill ?? activeSkill)
    : activeSkill
  const focusedLogo = selectedTech
    ? techLogos.find((t) => t.id === selectedTech)
    : logoForSkill(focused.name)
  const focusedProjects = selectedTech ? (TECH_PROJECTS[selectedTech] ?? []) : []

  function chooseGroup(group: SkillGroup) {
    setActiveGroup(group)
    const first = group.skills[0]
    setActiveSkillName(first.name)
    setSelectedTech(logoForSkill(first.name)?.id ?? null)
  }

  function chooseSkill(skill: Skill) {
    setActiveSkillName(skill.name)
    setSelectedTech(logoForSkill(skill.name)?.id ?? null)
  }

  /** Selecting a logo inside the brain also drives the information panel. */
  function selectTech(id: string) {
    const hit = skillByLogo.get(id)
    setSelectedTech(id)
    if (hit) {
      const group = skillGroups.find((g) => g.id === hit.groupId)
      if (group) setActiveGroup(group)
      setActiveSkillName(hit.skill.name)
    }
  }

  function scrollToPanel() {
    if (typeof document === 'undefined') return
    document.getElementById('skills-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="skills" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(122,150,255,0.10),rgba(139,92,246,0.05)_45%,transparent_70%)] blur-[110px]"
      />
      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          index="05"
          eyebrow="Inside My Mind"
          title="The Technology Behind My Ideas."
          description="A 3D map of how I think — curiosity, creativity, engineering and problem-solving, wired together. Select any technology to see where I am with it and where it has been applied."
        />

        <div
          ref={ref}
          className="mt-12 flex flex-col gap-8 xl:grid xl:grid-cols-[1fr_0.92fr] xl:items-start"
        >
          {/* ---------- Visualization (top on mobile, right on desktop) ---------- */}
          <div className="order-1 xl:order-2 xl:sticky xl:top-24">
            <div className="relative h-[24rem] w-full sm:h-[28rem] xl:h-[34rem]">
              {use3D ? (
                <Suspense fallback={<BrainFallback selectedTech={selectedTech} />}>
                  <BrainStage
                    reveal={inView && !reduced}
                    activeCategory={activeGroup.id}
                    selectedTech={selectedTech}
                    onSelectTech={selectTech}
                    quality={tier === 'high' ? 'high' : 'low'}
                  />
                </Suspense>
              ) : (
                <BrainFallback selectedTech={selectedTech} onSelect={selectTech} />
              )}
            </div>
            <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-platinum/40">
              {use3D ? 'Select any node to explore it' : 'Neural technology map'}
            </p>
          </div>

          {/* ---------- Information panel (bottom on mobile, left on desktop) ---------- */}
          <div id="skills-panel" className="order-2 scroll-mt-28 xl:order-1">
            <Reveal variant="fade">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Skill categories"
              >
                {skillGroups.map((group) => {
                  const isActive = activeGroup.id === group.id
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => chooseGroup(group)}
                      className={cn(
                        'min-h-11 shrink-0 rounded-full border px-4 text-xs font-medium transition-colors duration-300',
                        isActive
                          ? 'border-ice/50 bg-ice/[0.16] text-pearl'
                          : 'border-white/[0.12] bg-white/[0.03] text-platinum/75 hover:border-white/25 hover:text-pearl',
                      )}
                    >
                      {group.title}
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 overflow-hidden rounded-3xl glass-strong">
                <div className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.09] pb-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-ice/80">
                        {activeGroup.title}
                      </p>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-platinum/75">
                        {activeGroup.description}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/40">
                      No percentage ratings
                    </span>
                  </div>

                  <motion.div
                    key={activeGroup.id}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 grid gap-2.5 sm:grid-cols-2"
                    role="tabpanel"
                  >
                    {activeGroup.skills.map((skill) => {
                      const logo = logoForSkill(skill.name)
                      const isActive = skill.name === activeSkillName
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onClick={() => chooseSkill(skill)}
                          aria-pressed={isActive}
                          className={cn(
                            'flex min-h-[58px] items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors duration-300',
                            isActive
                              ? 'border-ice/45 bg-ice/[0.12]'
                              : 'border-white/[0.09] bg-white/[0.025] hover:border-white/[0.2] hover:bg-white/[0.045]',
                          )}
                        >
                          <span
                            className={cn(
                              'grid h-8 w-8 shrink-0 place-items-center rounded-lg border p-1.5',
                              isActive
                                ? 'border-white/25 bg-black/40 text-pearl'
                                : 'border-white/12 bg-black/30 text-platinum/70',
                            )}
                          >
                            {logo ? (
                              <TechMark logo={logo} tinted={isActive} />
                            ) : (
                              <span className="font-mono text-[11px] font-semibold text-platinum/70">
                                {skill.name.slice(0, 1)}
                              </span>
                            )}
                          </span>
                          <span
                            className={cn(
                              'flex-1 text-sm leading-snug',
                              isActive ? 'text-pearl' : 'text-platinum/85',
                            )}
                          >
                            {skill.name}
                          </span>
                          <span
                            className={cn(
                              'shrink-0 rounded-full border px-2 py-1 font-mono text-[9px] uppercase tracking-wider',
                              STAGE_TONE[skill.stage] ?? 'border-white/15 text-platinum/70',
                            )}
                          >
                            {skill.stage}
                          </span>
                        </button>
                      )
                    })}
                  </motion.div>

                  <motion.div
                    key={`${selectedTech ?? 'skill'}-${focused.name}`}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 rounded-xl border border-gold/20 bg-gold/[0.05] px-4 py-3.5"
                    aria-live="polite"
                  >
                    <div className="flex items-center gap-2.5">
                      {focusedLogo && (
                        <span className="grid h-6 w-6 place-items-center rounded-md border border-white/15 bg-black/35 p-1 text-pearl">
                          <TechMark logo={focusedLogo} tinted />
                        </span>
                      )}
                      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-gold/80">
                        {focused.name} · {focused.stage}
                      </span>
                      {selectedTech && (
                        <button
                          type="button"
                          onClick={scrollToPanel}
                          className="ml-auto font-mono text-[9px] uppercase tracking-[0.2em] text-platinum/45 transition-colors hover:text-pearl"
                        >
                          From the mind map
                        </button>
                      )}
                    </div>
                    <span className="mt-1.5 block text-sm leading-relaxed text-platinum/80">
                      {focused.detail}
                    </span>
                    {selectedTech && (
                      <span className="mt-2 block text-xs leading-relaxed text-platinum/60">
                        <span className="text-platinum/65">Applied in: </span>
                        {focusedProjects.length ? focusedProjects.join(' · ') : 'Not yet applied in a shipped project'}
                      </span>
                    )}
                  </motion.div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 * Lightweight brain fallback — used on phones / low-power devices and
 * while the WebGL chunk loads. Every technology logo stays visible on
 * two elliptical orbits around a glass "mind" core.
 * ------------------------------------------------------------------ */
function BrainFallback({
  selectedTech,
  onSelect,
}: {
  selectedTech: string | null
  onSelect?: (id: string) => void
}) {
  const rings = useMemo(() => {
    const half = Math.ceil(techLogos.length / 2)
    return [techLogos.slice(0, half), techLogos.slice(half)]
  }, [])

  return (
    <div className="relative mx-auto flex h-full w-full max-w-[34rem] items-center justify-center">
      {/* orbital guides */}
      <div aria-hidden className="absolute inset-[14%] rounded-full border border-white/[0.07]" />
      <div aria-hidden className="absolute inset-[3%] rounded-full border border-dashed border-white/[0.06]" />
      <div
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(119,191,255,0.12),transparent_62%)]"
      />

      {/* glass core */}
      <div className="relative z-10 grid h-24 w-24 place-items-center rounded-full border border-white/15 bg-graphite/80 text-center shadow-[0_0_80px_-30px_rgba(119,191,255,0.7)] backdrop-blur-xl sm:h-28 sm:w-28">
        <BrainCircuit className="h-9 w-9 text-ice/90" strokeWidth={1.4} />
      </div>

      {rings.map((ring, ringIndex) =>
        ring.map((logo, i) => {
          const rx = ringIndex === 0 ? 36 : 46
          const ry = ringIndex === 0 ? 33 : 43
          const offset = ringIndex === 0 ? 0 : Math.PI / ring.length
          const angle = (i / ring.length) * Math.PI * 2 - Math.PI / 2 + offset
          const x = 50 + Math.cos(angle) * rx
          const y = 50 + Math.sin(angle) * ry
          const hot = selectedTech === logo.id
          return (
            <button
              key={logo.id}
              type="button"
              onClick={() => onSelect?.(logo.id)}
              title={logo.label}
              className={cn(
                'absolute z-20 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border p-1.5 backdrop-blur transition-all duration-300 sm:h-11 sm:w-11 sm:p-2',
                hot
                  ? 'scale-110 border-white/40 bg-black/60 text-pearl shadow-[0_0_24px_-6px_rgba(119,191,255,0.8)]'
                  : 'border-white/12 bg-black/45 text-platinum/80 hover:border-white/30 hover:text-pearl',
              )}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <TechMark logo={logo} tinted={hot} />
            </button>
          )
        }),
      )}
    </div>
  )
}
