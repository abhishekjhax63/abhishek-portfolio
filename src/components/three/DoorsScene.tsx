import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { doors, type Door, type DoorMaterial } from '../../config/doors'
import { lerp } from '../../lib/utils'
import { StudioEnvironment } from './StudioEnvironment'

const accentHex: Record<Door['accent'], string> = {
  ice: '#77BFFF',
  gold: '#CBB58B',
  platinum: '#C7CDD4',
}

function DoorMaterialMesh({ material, hovered }: { material: DoorMaterial; hovered: boolean }) {
  const glow = hovered ? 0.9 : 0.12
  switch (material) {
    case 'titanium':
      return (
        <meshStandardMaterial color="#b8bfc8" metalness={1} roughness={0.34} envMapIntensity={1.5} />
      )
    case 'chrome':
      return (
        <meshStandardMaterial color="#e2e7ec" metalness={1} roughness={0.05} envMapIntensity={1.9} />
      )
    case 'wood':
      return (
        <meshStandardMaterial color="#6d4b2e" metalness={0.15} roughness={0.55} envMapIntensity={0.8} />
      )
    case 'concrete':
      return (
        <meshStandardMaterial color="#8b9098" metalness={0.06} roughness={0.92} envMapIntensity={0.5} />
      )
    case 'glass':
      return (
        <meshPhysicalMaterial
          color="#cfe2f5"
          transparent
          opacity={0.42}
          roughness={0.06}
          metalness={0.1}
          envMapIntensity={1.6}
        />
      )
    case 'server':
      return (
        <meshStandardMaterial
          color="#10141a"
          metalness={0.9}
          roughness={0.4}
          emissive="#77bfff"
          emissiveIntensity={glow}
        />
      )
  }
}

interface DoorProps {
  door: Door
  index: number
  onSelect: (id: string) => void
}

function InteractiveDoor({ door, index, onSelect }: DoorProps) {
  const group = useRef<THREE.Group>(null)
  const hinge = useRef<THREE.Group>(null)
  const handle = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)
  const open = useRef(0)

  // gentle arc for real perspective/depth
  const x = (index - (doors.length - 1) / 2) * 1.9
  const z = -Math.abs(x) * 0.16

  useFrame(() => {
    const target = hovered ? 1 : 0
    open.current = lerp(open.current, target, 0.12)
    if (hinge.current) hinge.current.rotation.y = -open.current * 0.62
    if (handle.current) handle.current.rotation.z = -open.current * 0.9
    if (group.current) {
      group.current.position.z = z + open.current * 0.35
      group.current.position.y = -open.current * 0.12
      const s = 1 + open.current * 0.05
      group.current.scale.setScalar(lerp(group.current.scale.x, s, 0.12))
    }
  })

  return (
    <group
      ref={group}
      position={[x, 0, z]}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        setHovered(false)
        document.body.style.cursor = ''
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(door.id)
      }}
    >
      {/* rounded frame */}
      <RoundedBox args={[1.62, 2.85, 0.22]} radius={0.06} smoothness={3} position={[0, 1.55, -0.06]}>
        <meshStandardMaterial color="#2a2f37" metalness={0.9} roughness={0.45} envMapIntensity={0.8} />
      </RoundedBox>

      {/* glowing threshold */}
      <mesh position={[0, 0.06, 0.16]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 0.06]} />
        <meshBasicMaterial color={accentHex[door.accent]} transparent opacity={0.35 + (hovered ? 0.55 : 0)} />
      </mesh>

      {/* hinged panel */}
      <group ref={hinge} position={[-0.78, 0, 0.05]}>
        <group position={[0.78, 1.55, 0]}>
          <RoundedBox args={[1.44, 2.6, 0.1]} radius={0.05} smoothness={3}>
            <DoorMaterialMesh material={door.material} hovered={hovered} />
          </RoundedBox>

          {/* accent light strip */}
          <mesh position={[0, 1.28, 0.06]}>
            <planeGeometry args={[1.2, 0.03]} />
            <meshBasicMaterial color={accentHex[door.accent]} transparent opacity={hovered ? 1 : 0.5} />
          </mesh>

          {/* handle */}
          <group ref={handle} position={[0.52, 0, 0.12]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.34, 16]} />
              <meshStandardMaterial color="#cbb58b" metalness={1} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.17, 0]}>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#e8d9b6" metalness={1} roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>

      {/* 3D label */}
      <Html position={[0, 3.25, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
        <div className="w-[180px] text-center">
          <div className="font-mono text-[10px] tracking-[0.3em] text-ice/80">{door.number}</div>
          <div className="mt-1 font-display text-[15px] font-semibold text-pearl">{door.title}</div>
          <div className="text-[9px] uppercase tracking-[0.25em] text-platinum/45">{door.tagline}</div>
        </div>
      </Html>
    </group>
  )
}

export function DoorsScene({ onSelect }: { onSelect: (id: string) => void }) {
  const rig = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (rig.current) {
      // subtle dolly driven by pointer x for corridor feel
      rig.current.position.x = lerp(rig.current.position.x, state.pointer.x * 1.1, 0.04)
      rig.current.rotation.y = lerp(rig.current.rotation.y, state.pointer.x * -0.05, 0.04)
    }
  })

  return (
    <>
      <color attach="background" args={['#070809']} />
      <fog attach="fog" args={['#070809', 12, 30]} />
      <StudioEnvironment intensity={0.85} />
      <ambientLight intensity={0.35} />

      <group ref={rig} position={[0, -1.4, 0]}>
        {doors.map((door, i) => (
          <InteractiveDoor key={door.id} door={door} index={i} onSelect={onSelect} />
        ))}

        {/* floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 3]} receiveShadow>
          <planeGeometry args={[40, 20]} />
          <meshStandardMaterial color="#0b0d11" metalness={0.7} roughness={0.35} envMapIntensity={0.6} />
        </mesh>
        {/* back wall */}
        <mesh position={[0, 4, -3]}>
          <planeGeometry args={[40, 16]} />
          <meshStandardMaterial color="#0a0c10" roughness={0.9} metalness={0.2} />
        </mesh>
      </group>
    </>
  )
}
