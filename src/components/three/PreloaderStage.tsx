import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Monogram } from './Monogram'
import { SceneCanvas } from './SceneCanvas'
import { StudioEnvironment } from './StudioEnvironment'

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

/**
 * The WebGL half of the intro title sequence (3D monogram + converging
 * particles). It is code-split so low-powered ("lite") devices never download
 * the three.js stack just to play the preloader — they receive the designed
 * CSS monogram fallback instead, keeping the intro premium but light.
 */
export function PreloaderStage({ progress }: { progress: number }) {
  return (
    <SceneCanvas camera={{ position: [0, 0, 6.5], fov: 38 }} pauseOffscreen={false}>
      <color attach="background" args={['#08090B']} />
      <StudioEnvironment intensity={1.1} />
      <ambientLight intensity={0.4} />
      <ConvergingParticles progress={progress} />
      <Monogram progress={Math.min(1, progress * 1.15)} sweep float={false} />
    </SceneCanvas>
  )
}
