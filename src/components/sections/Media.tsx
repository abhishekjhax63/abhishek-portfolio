import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  BookOpen,
  Film,
  Megaphone,
  Pause,
  Play,
  Scissors,
  Sparkles,
  TrendingUp,
  Volume2,
  VolumeX,
  type LucideIcon,
} from 'lucide-react'
import { GlassPanel } from '../ui/GlassPanel'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartImage } from '../ui/SmartImage'
import { mediaExperiences, mediaProjects, type GalleryItem } from '../../config/site'
import { cn } from '../../lib/utils'

const MEDIA_ICONS: Record<string, LucideIcon> = {
  doc: Film,
  short: Scissors,
  story: BookOpen,
  growth: TrendingUp,
  marketing: Megaphone,
}

/** Custom-controls video player. Only mounted when real projects exist. */
function ShowreelGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const active = items[index]

  useEffect(() => {
    setPlaying(false)
    setProgress(0)
    setDuration(0)
  }, [index])

  function togglePlay() {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) {
      void v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  function toggleMute() {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  function seek(e: MouseEvent<HTMLDivElement>) {
    const v = videoRef.current
    if (!v || !v.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    v.currentTime = ratio * v.duration
    setProgress(ratio * 100)
  }

  function fmt(t: number) {
    if (!Number.isFinite(t)) return '0:00'
    const m = Math.floor(t / 60)
    const s = Math.floor(t % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="overflow-hidden rounded-3xl glass-strong edge-light">
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={active.src}
          muted={muted}
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
          onTimeUpdate={(e) => {
            const v = e.currentTarget
            if (v.duration) setProgress((v.currentTime / v.duration) * 100)
          }}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button
            type="button"
            onClick={togglePlay}
            aria-label={`Play ${active.caption}`}
            className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/25"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
              <Play className="h-6 w-6 translate-x-0.5 text-pearl" />
            </span>
          </button>
        )}
      </div>

      <div className="flex items-center justify-between px-4 pt-3">
        <span className="font-display text-sm text-pearl">{active.caption}</span>
        {active.meta && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-platinum/45">
            {active.meta}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause' : 'Play'}
          className="flex h-11 w-11 items-center justify-center rounded-full text-pearl transition-colors hover:bg-white/10"
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="flex h-11 w-11 items-center justify-center rounded-full text-pearl transition-colors hover:bg-white/10"
        >
          {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
        <div
          role="slider"
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          tabIndex={0}
          onClick={seek}
          className="relative h-11 flex-1 cursor-pointer"
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/[0.12]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-ice to-ice/60"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-platinum/60">{fmt(duration)}</span>
      </div>

      {items.length > 1 && (
        <div className="flex gap-3 overflow-x-auto border-t border-white/[0.08] px-4 py-3 no-scrollbar">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${it.caption}`}
              aria-pressed={i === index}
              className={cn(
                'shrink-0 overflow-hidden rounded-xl border transition-all',
                i === index
                  ? 'border-ice/60 opacity-100'
                  : 'border-white/10 opacity-60 hover:opacity-100',
              )}
            >
              <SmartImage src={it.src} alt={it.caption} className="aspect-video w-28" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function Media() {
  const reduced = useReducedMotion()

  return (
    <section id="media" className="relative px-5 py-28 sm:px-8 sm:py-36">
      <div className="pointer-events-none absolute inset-0 flex justify-center" aria-hidden>
        <div className="h-full w-full max-w-4xl bg-[radial-gradient(60%_50%_at_50%_0%,rgba(119,191,255,0.06),transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-8xl">
        <SectionHeading
          eyebrow="Creative Media"
          title="Stories, Cut With Intent."
          description="Beyond interfaces — research-led documentaries, short-form edits and digital narratives built to hold attention and move people."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {mediaExperiences.map((exp, i) => {
                const Icon = MEDIA_ICONS[exp.id] ?? Sparkles
                return (
                  <li key={exp.id}>
                    <Reveal variant="fade" delay={i * 0.06}>
                      <div className="group flex items-start gap-4 py-5">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-ice transition-colors duration-500 group-hover:border-ice/40">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-medium text-pearl">
                            {exp.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-platinum/60">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            {mediaProjects.length > 0 ? (
              <Reveal variant="scale">
                <ShowreelGallery items={mediaProjects} />
              </Reveal>
            ) : (
              <Reveal variant="scale">
                <GlassPanel strong className="noise overflow-hidden p-2.5 sm:p-3">
                  <div className="relative aspect-video overflow-hidden rounded-[20px] bg-[radial-gradient(120%_120%_at_50%_0%,#1a1f27_0%,#0a0c10_55%,#050608_100%)]">
                    <div className="absolute inset-0 opacity-[0.12] [background:linear-gradient(0deg,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:34px_34px]" />
                    <div className="absolute inset-0 bg-[radial-gradient(80%_80%_at_50%_50%,transparent_30%,rgba(5,6,8,0.85)_100%)]" />

                    <div className="relative flex h-full flex-col items-center justify-center gap-5 px-6 text-center">
                      <motion.span
                        aria-hidden
                        className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]"
                        animate={
                          reduced
                            ? undefined
                            : {
                                boxShadow: [
                                  '0 0 0 0 rgba(119,191,255,0.25)',
                                  '0 0 0 18px rgba(119,191,255,0)',
                                ],
                              }
                        }
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { duration: 2.6, repeat: Infinity, ease: 'easeOut' }
                        }
                      >
                        <Play className="h-6 w-6 translate-x-0.5 text-ice" />
                      </motion.span>
                      <div>
                        <p className="font-display text-lg font-medium text-pearl">
                          Showreel Coming Soon
                        </p>
                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-platinum/55">
                          Selected creative work and case reels will appear here.
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-platinum/40">
                        <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
                        Only real, published work
                      </span>
                    </div>
                  </div>
                </GlassPanel>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
