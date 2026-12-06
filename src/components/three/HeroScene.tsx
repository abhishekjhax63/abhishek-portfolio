import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, MeshTransmissionMaterial, TorusKnot, Icosahedron, Octahedron } from '@react-three/drei'
import * as THREE from 'three'
import { useDeviceInfo } from '../../lib/useDeviceInfo'
import { StudioEnvironment } from './StudioEnvironment'

/* ---------------- atmospheric particles ---------------- */
function Particles({ count = 420 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null)
  const { positions } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.cos(phi) * 0.6
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return { positions }
  }, [count])

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.012
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        color="#c7cdd4"
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* ---------------- metallic abstract sculptures ---------------- */
function MetallicSculptures({ quality }: { quality: 'high' | 'low' | 'mobile' }) {
  const group = useRef<THREE.Group>(null)
  const detail = quality === 'high' ? 220 : 90

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (group.current) {
      group.current.rotation.y = t * 0.05
      group.current.children.forEach((c, i) => {
        c.rotation.x = t * (0.1 + i * 0.03)
        c.rotation.z = t * (0.06 + i * 0.02)
      })
    }
  })

  const metal = (color: string) => (
    <meshStandardMaterial color={color} metalness={1} roughness={0.2} envMapIntensity={1.6} />
  )

  return (
    <group ref={group} position={[2.7, 0.4, -1.5]} scale={0.95}>
      <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.9}>
        <TorusKnot args={[0.72, 0.2, detail, 32]} position={[0, 0.4, 0]}>
          {metal('#c7cdd4')}
        </TorusKnot>
      </Float>
      <Float speed={0.9} rotationIntensity={0.7} floatIntensity={1.1}>
        <Icosahedron args={[0.5, 0]} position={[-1.3, -0.9, 0.5]}>
          {metal('#9aa3ad')}
        </Icosahedron>
      </Float>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
        <Octahedron args={[0.42, 0]} position={[1.4, -1.1, 0.7]}>
          {metal('#d8c199')}
        </Octahedron>
      </Float>
    </group>
  )
}

/* ---------------- floating glass objects ---------------- */
function GlassObjects({ quality }: { quality: 'high' | 'low' | 'mobile' }) {
  const useTransmission = quality === 'high'

  const glass = useTransmission ? (
    <MeshTransmissionMaterial
      samples={4}
      thickness={0.5}
      roughness={0.06}
      transmission={1}
      ior={1.32}
      chromaticAberration={0.05}
      color="#dfe8f2"
    />
  ) : (
    <meshPhysicalMaterial
      color="#cfe2f5"
      transparent
      opacity={0.32}
      roughness={0.08}
      metalness={0.1}
      envMapIntensity={1.4}
    />
  )

  return (
    <group position={[-3, -0.4, -0.5]}>
      <Float speed={1.2} rotationIntensity={0.9} floatIntensity={1.4}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          {glass}
        </mesh>
      </Float>
      <Float speed={0.8} rotationIntensity={0.6} floatIntensity={1.1}>
        <mesh position={[1.1, -0.7, 0.9]} rotation={[0.4, 0.6, 0.2]}>
          <torusGeometry args={[0.42, 0.13, 24, 60]} />
          {glass}
        </mesh>
      </Float>
    </group>
  )
}

/* ---------------- camera rig with pointer parallax ---------------- */
function Rig() {
  const { camera, pointer } = useThree()
  const target = useRef(new THREE.Vector3())
  const { isTouch } = useDeviceInfo()

  useFrame(() => {
    // subtle, damped pointer parallax (disabled feel on touch)
    const intensity = isTouch ? 0.4 : 1
    target.current.set(pointer.x * 0.9 * intensity, pointer.y * 0.55 * intensity, 6)
    camera.position.lerp(target.current, 0.035)
    camera.lookAt(0, 0, 0)
  })
  return null
}

export function HeroScene() {
  const { tier } = useDeviceInfo()
  const particleCount = tier === 'high' ? 480 : tier === 'low' ? 220 : 140

  return (
    <>
      <color attach="background" args={['#08090B']} />
      <fog attach="fog" args={['#08090B', 9, 22]} />
      <StudioEnvironment intensity={tier === 'high' ? 1 : 0.8} />
      <ambientLight intensity={0.4} />
      <spotLight
        position={[6, 8, 6]}
        angle={0.5}
        penumbra={1}
        intensity={60}
        color="#ffffff"
      />
      <Rig />
      <Particles count={particleCount} />
      <MetallicSculptures quality={tier} />
      <GlassObjects quality={tier} />
    </>
  )
}
