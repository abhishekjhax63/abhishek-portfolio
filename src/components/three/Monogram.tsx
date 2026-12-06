import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import type { Group, PointLight } from 'three'
import { lerp } from '../../lib/utils'

interface MonogramProps {
  /** 0 = exploded / invisible, 1 = fully assembled */
  progress?: number
  /** enable the travelling light beam */
  sweep?: boolean
  /** metal tint */
  gold?: boolean
  float?: boolean
}

/**
 * Original 3D "AJ" monogram built entirely from geometry
 * (no external model / font files). Metallic PBR material.
 */
export function Monogram({ progress = 1, sweep = true, gold = false, float = true }: MonogramProps) {
  const group = useRef<Group>(null)
  const beam = useRef<PointLight>(null)
  const p = useRef(progress)
  const t = useRef(0)

  useFrame((_, delta) => {
    t.current += delta
    p.current = lerp(p.current, progress, 0.08)

    const g = group.current
    if (g) {
      // assembly: letters slide in from their sides + scale up
      const pr = p.current
      g.scale.setScalar(0.85 + pr * 0.15)
      g.rotation.y = (1 - pr) * 0.6 + (float ? Math.sin(t.current * 0.35) * 0.09 : 0)
      g.rotation.x = float ? Math.sin(t.current * 0.28) * 0.05 : 0
      g.position.y = float ? Math.sin(t.current * 0.6) * 0.06 : 0

      const a = g.getObjectByName('letterA')
      const j = g.getObjectByName('letterJ')
      if (a) a.position.x = -0.62 - (1 - pr) * 1.4
      if (j) j.position.x = 0.66 + (1 - pr) * 1.4
      if (a) a.rotation.z = (1 - pr) * 0.4
      if (j) j.rotation.z = -(1 - pr) * 0.4
    }

    if (sweep && beam.current) {
      const cycle = (t.current % 3.2) / 3.2
      const x = lerp(-2.4, 2.4, cycle)
      beam.current.position.set(x, 0.25, 1.6)
      beam.current.intensity = 26 * (1 - Math.abs(cycle - 0.5) * 1.4)
    }
  })

  const metal = gold ? '#d8c199' : '#c7cdd4'

  const material = (
    <meshStandardMaterial
      color={metal}
      metalness={1}
      roughness={0.22}
      envMapIntensity={1.5}
    />
  )

  return (
    <group ref={group}>
      {/* ---------- LETTER A ---------- */}
      <group name="letterA">
        {[-1, 1].map((dir) => (
          <RoundedBox
            key={dir}
            args={[0.15, 1.5, 0.2]}
            radius={0.04}
            smoothness={4}
            position={[dir * 0.27, 0, 0]}
            rotation={[0, 0, dir * -0.21]}
            castShadow
          >
            {material}
          </RoundedBox>
        ))}
        <RoundedBox
          args={[0.56, 0.14, 0.2]}
          radius={0.04}
          smoothness={4}
          position={[0, -0.18, 0]}
        >
          {material}
        </RoundedBox>
      </group>

      {/* ---------- LETTER J ---------- */}
      <group name="letterJ">
        <RoundedBox
          args={[0.15, 1.16, 0.2]}
          radius={0.04}
          smoothness={4}
          position={[0.16, 0.17, 0]}
        >
          {material}
        </RoundedBox>
        {/* hook — quarter-ish torus */}
        <mesh position={[-0.06, -0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.22, 0.075, 16, 24, Math.PI]} />
          {material}
        </mesh>
        <RoundedBox
          args={[0.36, 0.14, 0.2]}
          radius={0.04}
          smoothness={4}
          position={[0.16, 0.69, 0]}
        >
          {material}
        </RoundedBox>
      </group>

      {/* travelling light beam */}
      {sweep && (
        <pointLight ref={beam as unknown as React.Ref<PointLight>} color="#ffffff" distance={6} intensity={0} />
      )}
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -2, 3]} intensity={6} color="#77bfff" distance={9} />
      <pointLight position={[3.2, 1.5, 2.4]} intensity={5} color="#cbb58b" distance={10} />
    </group>
  )
}
