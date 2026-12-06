import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial } from '@react-three/drei'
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

/* ---------------- metallic rings + rotating chrome spheres ---------------- */
function Sculptures({ quality }: { quality: 'high' | 'low' | 'mobile' }) {
  const seg = quality === 'high' ? 128 : 72
  const metal = (color: string, roughness = 0.18) => (
    <meshStandardMaterial color={color} metalness={1} roughness={roughness} envMapIntensity={1.7} />
  )

  return (
    <>
      {/* large silver ring — top right depth */}
      <Float speed={0.8} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[3.4, 1.5, -2]} rotation={[0.9, 0.4, 0]}>
          <torusGeometry args={[1.15, 0.16, 28, seg]} />
          {metal('#c7cdd4', 0.22)}
        </mesh>
      </Float>

      {/* ice-blue light wave ring */}
      <Float speed={1.1} rotationIntensity={0.6} floatIntensity={1}>
        <mesh position={[-3.6, 0.9, -1.4]} rotation={[0.4, 0.9, 0.5]}>
          <torusGeometry args={[0.82, 0.05, 20, seg]} />
          <meshStandardMaterial
            color="#bfe0ff"
            emissive="#4aa3ff"
            emissiveIntensity={1.6}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* chrome sphere — left low */}
      <Float speed={1.3} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh position={[-2.4, -1.5, -0.6]}>
          <sphereGeometry args={[0.5, 48, 48]} />
          {metal('#e2e7ec', 0.06)}
        </mesh>
      </Float>

      {/* chrome sphere — right low */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[2.9, -1.7, -0.9]}>
          <sphereGeometry args={[0.34, 40, 40]} />
          {metal('#c7cdd4', 0.08)}
        </mesh>
      </Float>
    </>
  )
}

/* ---------------- transparent floating glass objects ---------------- */
function GlassObjects({ quality }: { quality: 'high' | 'low' | 'mobile' }) {
  const glass =
    quality === 'high' ? (
      <MeshTransmissionMaterial
        samples={4}
        thickness={0.6}
        roughness={0.05}
        transmission={1}
        ior={1.34}
        chromaticAberration={0.05}
        color="#dfe8f2"
      />
    ) : (
      <meshPhysicalMaterial
        color="#cfe2f5"
        transparent
        opacity={0.28}
        roughness={0.08}
        metalness={0.1}
        envMapIntensity={1.4}
      />
    )

  return (
    <>
      <Float speed={0.9} rotationIntensity={0.7} floatIntensity={1.3}>
        <mesh position={[0.2, 1.8, -2.6]} rotation={[0.5, 0.7, 0.2]}>
          <icosahedronGeometry args={[0.62, 0]} />
          {glass}
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh position={[-1.2, 2.1, -2]} rotation={[0.3, 0.4, 0.6]}>
          <torusGeometry args={[0.4, 0.12, 22, 60]} />
          {glass}
        </mesh>
      </Float>
    </>
  )
}

/**
 * Persistent, scroll-reactive ambient environment.
 * Sits behind the whole site — never intercepts pointer events —
 * and gently shifts perspective as the page scrolls.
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
    g.rotation.y = scroll.current * 0.9
    g.rotation.x = -scroll.current * 0.22
    g.position.y = scroll.current * 1.4
    g.position.x = scroll.current * -0.5
  })

  const particleCount = tier === 'high' ? 380 : tier === 'low' ? 180 : 110

  return (
    <>
      <StudioEnvironment intensity={tier === 'high' ? 1 : 0.8} />
      <ambientLight intensity={0.42} />
      <directionalLight position={[6, 8, 6]} intensity={1.1} color="#ffffff" />
      <pointLight position={[-6, 2, 2]} intensity={24} color="#77bfff" distance={20} />
      <pointLight position={[6, -2, 2]} intensity={16} color="#cbb58b" distance={20} />
      <group ref={group}>
        <Particles count={particleCount} />
        <Sculptures quality={tier} />
        <GlassObjects quality={tier} />
      </group>
    </>
  )
}
