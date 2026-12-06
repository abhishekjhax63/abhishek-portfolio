import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useDeviceInfo } from '../../lib/useDeviceInfo'
import { lerp } from '../../lib/utils'
import { StudioEnvironment } from './StudioEnvironment'

/* Deterministic particle field, precomputed once (keeps render pure). */
const MAX_PARTICLES = 400
const PARTICLE_POSITIONS = (() => {
  const arr = new Float32Array(MAX_PARTICLES * 3)
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const r = 7 + Math.random() * 12
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    arr[i * 3 + 1] = r * Math.cos(phi) * 0.7
    arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
  }
  return arr
})()

/* Soft vertical light gradient, generated once for volumetric studio shafts. */
const SHAFT_TEXTURE = (() => {
  const canvas = document.createElement('canvas')
  canvas.width = 64
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, 256)
    g.addColorStop(0, 'rgba(220,230,242,0.42)')
    g.addColorStop(0.45, 'rgba(200,214,232,0.1)')
    g.addColorStop(1, 'rgba(180,200,220,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 64, 256)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
})()

/* ---------------- atmospheric particles with real depth ---------------- */
function Particles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null)
  const positions = PARTICLE_POSITIONS.subarray(0, count * 3)

  useFrame((state) => {
    const pts = ref.current
    if (!pts) return
    pts.rotation.y = state.clock.elapsedTime * 0.01
    pts.rotation.x = Math.sin(state.clock.elapsedTime * 0.04) * 0.04
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        sizeAttenuation
        color="#c7cdd4"
        transparent
        opacity={0.5}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ---------------- volumetric studio spotlight beams ---------------- */
function LightShafts() {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const t = state.clock.elapsedTime
    g.rotation.z = Math.sin(t * 0.08) * 0.03
    g.position.y = Math.sin(t * 0.12) * 0.4
  })

  return (
    <group ref={group}>
      <mesh position={[-4.6, 1.5, -3.2]} rotation={[0, 0, 0.22]}>
        <planeGeometry args={[3, 18]} />
        <meshBasicMaterial
          map={SHAFT_TEXTURE}
          transparent
          opacity={0.55}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[4.2, 1.8, -3.6]} rotation={[0, 0, -0.2]}>
        <planeGeometry args={[3.4, 18]} />
        <meshBasicMaterial
          map={SHAFT_TEXTURE}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh position={[0.4, 2.4, -5]}>
        <planeGeometry args={[2.2, 16]} />
        <meshBasicMaterial
          map={SHAFT_TEXTURE}
          transparent
          opacity={0.26}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

/**
 * Persistent, scroll-reactive cinematic environment.
 * Sits behind the whole site — never intercepts pointer events.
 * A pure lighting + atmosphere stage: no floating objects, no props,
 * just studio light, volumetric shafts and drifting particles that
 * quote the brief's "sophisticated cinematic lighting environment".
 */
export function AmbientScene() {
  const { tier } = useDeviceInfo()
  const group = useRef<THREE.Group>(null)
  const scroll = useRef(0)
  const target = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      target.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useFrame(() => {
    scroll.current = lerp(scroll.current, target.current, 0.055)
    const g = group.current
    if (!g) return
    g.rotation.y = scroll.current * 0.5
    g.rotation.x = -scroll.current * 0.14
    g.position.y = scroll.current * 1.1
    g.position.x = scroll.current * -0.35
  })

  const particleCount = tier === 'high' ? 380 : tier === 'low' ? 180 : 110

  return (
    <>
      <StudioEnvironment intensity={tier === 'high' ? 1 : 0.8} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[6, 8, 6]} intensity={1.15} color="#ffffff" />
      <pointLight position={[-6, 2, 2]} intensity={26} color="#77bfff" distance={22} />
      <pointLight position={[6, -2, 2]} intensity={16} color="#cbb58b" distance={22} />
      <group ref={group}>
        <LightShafts />
        <Particles count={particleCount} />
      </group>
    </>
  )
}
