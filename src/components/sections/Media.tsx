import { useEffect, useRef, useState, type MouseEvent } from 'react'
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
import { PremiumGlassBanner } from '../ui/PremiumGlassBanner'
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
                <PremiumGlassBanner className="overflow-hidden" surfaceClassName="noise p-2.5 sm:p-3">
                  <div className="relative aspect-video overflow-hidden rounded-[20px] bg-[radial-gradient(110%_100%_at_10%_0%,#232b35_0%,#0c1016_52%,#07090c_100%)] p-5 sm:p-8">
                    <div className="absolute inset-0 opacity-[0.1] [background:linear-gradient(0deg,rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:32px_32px]" />
                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ice/75 sm:text-[10px]">
                            Creative practice
                          </p>
                          <h3 className="mt-3 max-w-md font-display text-[clamp(1.65rem,4vw,3rem)] font-medium leading-[1.02] text-pearl">
                            Ideas, shaped into stories.
                          </h3>
                        </div>
                        <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-gold sm:flex">
                          <Sparkles className="h-5 w-5" />
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {[
                          ['01', 'Find the idea'],
                          ['02', 'Shape the story'],
                          ['03', 'Share with purpose'],
                        ].map(([number, label], index) => (
                          <div
                            key={number}
                            className={cn(
                              'min-w-0 rounded-xl border p-3 sm:rounded-2xl sm:p-4',
                              index === 1
                                ? 'border-ice/25 bg-ice/[0.08]'
                                : 'border-white/[0.1] bg-black/20',
                            )}
                          >
                            <span className="font-mono text-[8px] tracking-[0.2em] text-platinum/45 sm:text-[9px]">
                              {number}
                            </span>
                            <p className="mt-2 text-[10px] leading-snug text-platinum/80 sm:text-xs">
                              {label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="px-3 pb-2 pt-4 text-xs leading-relaxed text-platinum/50 sm:px-5 sm:text-sm">
                    Digital content, event communication and product storytelling. This is a
                    description of my creative practice, not a fabricated reel or client showcase.
                  </p>
                </PremiumGlassBanner>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
