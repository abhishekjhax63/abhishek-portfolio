import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { motion } from 'motion/react'
import { Monogram } from '../three/Monogram'
import { SceneCanvas } from '../three/SceneCanvas'
import { StudioEnvironment } from '../three/StudioEnvironment'
import { pad } from '../../lib/utils'

const PHASES = ['Building Beyond Boundaries.', 'Curiosity. Creativity. Code.', 'Welcome to my world.']

/* particles that converge toward the monogram centre */
function ConvergingParticles({ progress }: { progress: number }) {
  const ref = useRef<THREE.Points>(null)
  const count = 900
  const { start, targets } = useMemo(() => {
    const start = new Float32Array(count * 3)
    const targets = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 9 + Math.random() * 12
      start[i * 3] = (Math.random() - 0.5) * 2 * r
      start[i * 3 + 1] = (Math.random() - 0.5) * 2 * r
      start[i * 3 + 2] = (Math.random() - 0.5) * 2 * r
      // converge to a tight knot around origin (monogram silhouette)
      targets[i * 3] = (Math.random() - 0.5) * 1.6
      targets[i * 3 + 1] = (Math.random() - 0.5) * 1.6
      targets[i * 3 + 2] = (Math.random() - 0.5) * 0.4
    }
    return { start, targets }
  }, [])

  const posRef = useRef<Float32Array>(start.slice())

  useFrame(() => {
    const p = ref.current
    if (!p) return
    const arr = posRef.current
    const t = Math.min(1, progress)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      arr[i3] = start[i3] + (targets[i3] - start[i3]) * t
      arr[i3 + 1] = start[i3 + 1] + (targets[i3 + 1] - start[i3 + 1]) * t
      arr[i3 + 2] = start[i3 + 2] + (targets[i3 + 2] - start[i3 + 2]) * t
    }
    const attr = p.geometry.getAttribute('position') as THREE.BufferAttribute
    attr.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[posRef.current, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        sizeAttenuation
        color="#c7cdd4"
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0) // 0..1
  const [exiting, setExiting] = useState(false)
  const [phase, setPhase] = useState(0)
  const done = useRef(false)

  // Keep the full intro under two seconds, including its exit transition.
  useEffect(() => {
    const start = performance.now()
    const duration = 1200
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      // ease-out
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(eased)
      setPhase(Math.min(PHASES.length - 1, Math.floor(t * PHASES.length)))

      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else if (!done.current) {
        done.current = true
        setExiting(true)
        setTimeout(onComplete, 450)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onComplete])

  const pct = Math.round(progress * 100)
  const showName = progress > 0.62

  function skip() {
    if (done.current) return
    done.current = true
    setExiting(true)
    setTimeout(onComplete, 300)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-obsidian"
      initial={{ opacity: 1 }}
      animate={exiting ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* 3D monogram stage */}
      <div className="absolute inset-0">
        <SceneCanvas
          camera={{ position: [0, 0, 6.5], fov: 38 }}
          pauseOffscreen={false}
          fallback={
            <div className="flex h-full w-full items-center justify-center bg-obsidian">
              <MonogramMarkFallback />
            </div>
          }
        >
          <color attach="background" args={['#08090B']} />
          <StudioEnvironment intensity={1.1} />
          <ambientLight intensity={0.4} />
          <ConvergingParticles progress={progress} />
          <Monogram progress={Math.min(1, progress * 1.15)} sweep float={false} />
        </SceneCanvas>
      </div>

      {/* radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,transparent_0%,rgba(5,6,8,0.72)_100%)]" />

      {/* responsive metallic name reveal */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
        <motion.div
          initial={{ clipPath: 'inset(0 100% 0 0)' }}
          animate={{ clipPath: showName ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-full overflow-visible"
        >
          <motion.h1
            data-text="ABHISHEK JHA"
            data-revealed={showName}
            className="nameplate-metal relative w-fit max-w-full whitespace-nowrap text-center font-serif text-[clamp(1.9rem,10.2vw,8.5rem)] font-semibold italic leading-[1.12] tracking-[0.015em]"
          >
            ABHISHEK JHA
          </motion.h1>
        </motion.div>
      </div>

      {/* bottom HUD */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-10">
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-platinum/60">
          <motion.span
            key={phase}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block"
          >
            {PHASES[phase]}
          </motion.span>
        </div>
        <div className="font-display text-4xl font-semibold tabular-nums text-pearl sm:text-6xl">
          {pad(pct, 2)}
          <span className="text-platinum/40">%</span>
        </div>
      </div>

      {/* progress line */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-ice via-white to-gold transition-[width] duration-200 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* skip */}
      <button
        onClick={skip}
        className="absolute right-6 top-6 rounded-full border border-white/15 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-platinum/70 transition hover:border-white/40 hover:text-pearl sm:right-10 sm:top-10"
      >
        Skip Intro
      </button>
    </motion.div>
  )
}

function MonogramMarkFallback() {
  return (
    <span className="metal-text font-display text-6xl font-bold tracking-tightest">AJ</span>
  )
}
