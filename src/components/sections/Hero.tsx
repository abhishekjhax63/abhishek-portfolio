import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { SceneCanvas } from '../three/SceneCanvas'
import { HeroScene } from '../three/HeroScene'
import { Button3D } from '../ui/Button3D'
import { SmartImage } from '../ui/SmartImage'
import { site } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'

function AnimatedTitle() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % site.animatedTitles.length), 2400)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="relative h-6 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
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

export function Hero() {
  const portraitRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = portraitRef.current
    if (!el) return
    if (window.matchMedia('(pointer: coarse)').matches) return
    const onMove = (e: MouseEvent) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 12
      const ry = (e.clientY / window.innerHeight - 0.5) * -10
      el.style.transform = `perspective(1000px) rotateY(${rx}deg) rotateX(${ry}deg)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* 3D background */}
      <div className="absolute inset-0">
        <SceneCanvas camera={{ position: [0, 0, 6], fov: 42 }}>
          <HeroScene />
        </SceneCanvas>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_10%,transparent_0%,rgba(5,6,8,0.55)_60%,rgba(5,6,8,0.92)_100%)]" />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-8xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {/* status */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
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

            <AnimatedTitle />

            {/* headline */}
            <h1 className="mt-4 font-display font-semibold leading-[0.86] tracking-tightest">
              {['ABHISHEK', 'JHA.'].map((line, idx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    className="metal-text block text-[clamp(3.2rem,13vw,10rem)]"
                    initial={{ y: '108%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.1, delay: 0.35 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.7 }}
              className="mt-7 max-w-xl text-pretty text-sm leading-relaxed text-platinum/70 sm:text-base"
            >
              {site.brandStatement}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.85 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button3D variant="metal" size="lg" onClick={() => scrollToSection('#work')}>
                Explore My Work
              </Button3D>
              <Button3D variant="glass" size="lg" onClick={() => scrollToSection('#contact')}>
                Let's Collaborate
              </Button3D>
              <Button3D variant="ghost" size="lg" onClick={() => scrollToSection('#journey')}>
                View My Journey
              </Button3D>
            </motion.div>
          </div>

          {/* portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div ref={portraitRef} className="mx-auto max-w-sm transition-transform duration-300 ease-out">
              <div className="group relative rounded-[28px] glass-strong edge-light p-3">
                <div className="absolute -inset-px rounded-[28px] bg-gradient-to-b from-white/15 via-transparent to-transparent opacity-60" />
                <SmartImage
                  src={site.portrait || undefined}
                  alt={site.portraitAlt}
                  label={site.name}
                  loading="eager"
                  className="aspect-[4/5] rounded-[20px]"
                />
                {/* floating caption */}
                <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl glass px-4 py-3">
                  <div>
                    <div className="font-display text-sm font-semibold text-pearl">{site.name}</div>
                    <div className="text-[9px] uppercase tracking-[0.24em] text-platinum/60">
                      Creative Developer & Product Builder
                    </div>
                  </div>
                  <span className="h-8 w-8 rounded-full border border-gold/40 bg-gold/10" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.button
          onClick={() => scrollToSection('#doors')}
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
