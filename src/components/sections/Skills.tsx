import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { skillGroups } from '../../config/site'
import { cn } from '../../lib/utils'
import { Reveal } from '../ui/Reveal'
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
import { SectionHeading } from '../ui/SectionHeading'

type SkillGroup = (typeof skillGroups)[number]

const orbitLabels = ['HTML', 'CSS', 'JS', 'AI', 'CLOUD', 'UI/UX']

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillGroup>(skillGroups[0])
  const [activeSkill, setActiveSkill] = useState<string>(skillGroups[0].skills[0].name)
  const reduced = useReducedMotion()
  const selected = activeGroup.skills.find((skill) => skill.name === activeSkill) ?? activeGroup.skills[0]

  function chooseGroup(group: SkillGroup) {
    setActiveGroup(group)
    setActiveSkill(group.skills[0].name)
  }

  return (
    <section id="skills" className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-48 top-1/4 h-[32rem] w-[32rem] rounded-full bg-ice/[0.045] blur-[120px]"
      />
      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="Technology Ecosystem"
          title="Tools I’m Learning to Shape."
          description="A growing toolkit, organized by where I’m building, exploring and learning."
        />

        <div className="mt-12 grid gap-8 xl:grid-cols-[1fr_0.8fr]">
          <Reveal variant="fade">
            <div className="flex gap-2 overflow-x-auto pb-3 no-scrollbar" role="tablist" aria-label="Skill categories">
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
                      'min-h-11 shrink-0 rounded-full border px-4 text-xs font-medium transition-colors',
                      isActive
                        ? 'border-ice/40 bg-ice/[0.12] text-pearl'
                        : 'border-white/[0.1] bg-white/[0.02] text-platinum/65 hover:border-white/20 hover:text-pearl',
                    )}
                  >
                    {group.title}
                  </button>
                )
              })}
            </div>

            <PremiumGlassBanner className="mt-5" surfaceClassName="p-5 sm:p-7">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-ice/70">
                    {activeGroup.title}
                  </p>
                  <p className="mt-2 text-sm text-platinum/60">{activeGroup.description}</p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-platinum/35">
                  No percentage ratings
                </span>
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2" role="tabpanel">
                {activeGroup.skills.map((skill) => {
                  const isActive = skill.name === activeSkill
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setActiveSkill(skill.name)}
                      aria-pressed={isActive}
                      className={cn(
                        'flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 text-left transition-colors',
                        isActive
                          ? 'border-ice/35 bg-ice/[0.08] text-pearl'
                          : 'border-white/[0.07] bg-white/[0.015] text-platinum/70 hover:border-white/[0.16] hover:text-pearl',
                      )}
                    >
                      <span className="text-sm">{skill.name}</span>
                      <span className="shrink-0 rounded-full bg-black/20 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-platinum/45">
                        {skill.stage}
                      </span>
                    </button>
                  )
                })}
              </div>

              <motion.div
                key={selected.name}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 min-h-16 rounded-xl border border-gold/15 bg-gold/[0.035] px-4 py-3"
                aria-live="polite"
              >
                <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-gold/70">
                  {selected.name} · {selected.stage}
                </span>
                <span className="mt-1 block text-sm text-platinum/70">{selected.detail}</span>
              </motion.div>
            </PremiumGlassBanner>
          </Reveal>

          <Reveal variant="scale" delay={0.08} className="flex min-h-[25rem] items-center justify-center">
            <div className="relative flex aspect-square w-full max-w-[30rem] items-center justify-center">
              <motion.div
                aria-hidden
                className="absolute inset-[10%] rounded-full border border-white/[0.08]"
                animate={reduced ? undefined : { rotate: -360 }}
                transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-ice shadow-[0_0_18px_rgba(119,191,255,0.8)]" />
              </motion.div>
              <div aria-hidden className="absolute inset-[22%] rounded-full border border-gold/[0.16]" />
              <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/[0.15] bg-graphite/80 text-center shadow-[0_0_90px_-40px_rgba(119,191,255,0.6)] backdrop-blur-xl sm:h-44 sm:w-44">
                <span className="font-display text-4xl font-semibold tracking-tight text-pearl">AJ</span>
                <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-platinum/45">
                  learning in motion
                </span>
              </div>

              {orbitLabels.map((label, index) => {
                const angle = (index / orbitLabels.length) * Math.PI * 2 - Math.PI / 2
                const radius = 45
                const x = 50 + Math.cos(angle) * radius
                const y = 50 + Math.sin(angle) * radius
                return (
                  <span
                    key={label}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.12] bg-obsidian/80 px-3 py-2 font-mono text-[9px] tracking-[0.14em] text-platinum/70 shadow-lg backdrop-blur"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    {label}
                  </span>
                )
              })}
              <div aria-hidden className="absolute inset-[3%] rounded-full border border-dashed border-white/[0.06]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
