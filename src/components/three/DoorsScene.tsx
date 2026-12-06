import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Html, MeshReflectorMaterial, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { doors, type Door, type DoorMaterial } from '../../config/doors'
import { clamp, lerp } from '../../lib/utils'
import { StudioEnvironment } from './StudioEnvironment'

/* ------------------------------------------------------------------ *
 * Corridor geometry constants — doors are noticeably larger than the
 * previous build and share one consistent proportion.
 * ------------------------------------------------------------------ */
const FOV = 42
const DOOR_W = 1.9
const DOOR_H = 3.4
const FRAME_W = DOOR_W + 0.28
const FRAME_H = DOOR_H + 0.3
const SPACING = 2.18
/** world-space height the camera looks at (vertical centre of the corridor) */
const LOOK_Y = 1.62
/** half of the vertical content we must keep in frame (floor → heading) */
const CONTENT_HALF_H = 2.62
/** half of the horizontal content we must keep in frame */
const HALF_W = (SPACING * (doors.length - 1)) / 2 + FRAME_W / 2 + 0.28

const accentHex: Record<Door['accent'], string> = {
  ice: '#77BFFF',
  gold: '#CBB58B',
  platinum: '#C7CDD4',
}

/** Distance at which every door (and its heading) fits both axes. */
function fitDistance(aspect: number): number {
  const tanY = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
  const distV = CONTENT_HALF_H / tanY
  const distH = HALF_W / (tanY * Math.max(aspect, 0.6))
  return clamp(Math.max(distV, distH), 7.4, 13.5)
}

/* ------------------------------------------------------------------ *
 * Premium panel materials — dark chrome frames carry every door, the
 * panel itself varies between titanium, glass and other finishes.
 * ------------------------------------------------------------------ */
function DoorMaterialMesh({
  material,
  hovered,
  selected,
}: {
  material: DoorMaterial
  hovered: boolean
  selected: boolean
}) {
  const glow = selected ? 1.5 : hovered ? 0.9 : 0.14
  switch (material) {
    case 'titanium':
      return (
        <meshStandardMaterial color="#b6bdc6" metalness={1} roughness={0.3} envMapIntensity={1.6} />
      )
    case 'chrome':
      return (
        <meshStandardMaterial color="#dfe5ec" metalness={1} roughness={0.06} envMapIntensity={2.1} />
      )
    case 'wood':
      return (
        <meshPhysicalMaterial
          color="#5b3d26"
          metalness={0.35}
          roughness={0.42}
          clearcoat={0.7}
          clearcoatRoughness={0.25}
          envMapIntensity={1}
        />
      )
    case 'concrete':
      return (
        <meshStandardMaterial color="#7f848c" metalness={0.08} roughness={0.9} envMapIntensity={0.55} />
      )
    case 'glass':
      return (
        <meshPhysicalMaterial
          color="#cfe2f5"
          transparent
          opacity={0.4}
          roughness={0.04}
          metalness={0.06}
          envMapIntensity={1.9}
        />
      )
    case 'server':
      return (
        <meshStandardMaterial
          color="#0d1117"
          metalness={0.95}
          roughness={0.32}
          emissive="#77bfff"
          emissiveIntensity={glow}
        />
      )
  }
}

/* ------------------------------------------------------------------ *
 * Animated illuminated strips — four thin emissive bars around the door
 * opening plus a light "runner" that travels the perimeter.
 * ------------------------------------------------------------------ */
function FrameStrips({
  w,
  h,
  y,
  z,
  color,
  active,
}: {
  w: number
  h: number
  y: number
  z: number
  color: string
  active: boolean
}) {
  const runner = useRef<THREE.Mesh>(null)
  const bars = useRef<THREE.Group>(null)
  const t = useRef(0)

  useFrame((_, dt) => {
    t.current = (t.current + dt * 0.42) % 1
    const per = 2 * (w + h)
    let d = t.current * per
    let px: number
    let py: number
    if (d < w) {
      px = -w / 2 + d
      py = h / 2
    } else if ((d -= w) < h) {
      px = w / 2
      py = h / 2 - d
    } else if ((d -= h) < w) {
      px = w / 2 - d
      py = -h / 2
    } else {
      d -= w
      px = -w / 2
      py = -h / 2 + d
    }
    if (runner.current) runner.current.position.set(px, y + py, z)
    if (bars.current) {
      const pulse = 0.6 + Math.sin(t.current * Math.PI * 4) * 0.18
      bars.current.children.forEach((child) => {
        const mesh = child as THREE.Mesh
        const mat = mesh.material as THREE.MeshBasicMaterial
        mat.opacity = (active ? 0.95 : 0.4) * pulse
      })
    }
  })

  const barMat = { color, transparent: true, opacity: 0.5 } as const

  return (
    <group>
      <group ref={bars}>
        <mesh position={[0, y + h / 2, z]}>
          <boxGeometry args={[w, 0.035, 0.035]} />
          <meshBasicMaterial {...barMat} />
        </mesh>
        <mesh position={[0, y - h / 2, z]}>
          <boxGeometry args={[w, 0.035, 0.035]} />
          <meshBasicMaterial {...barMat} />
        </mesh>
        <mesh position={[-w / 2, y, z]}>
          <boxGeometry args={[0.035, h, 0.035]} />
          <meshBasicMaterial {...barMat} />
        </mesh>
        <mesh position={[w / 2, y, z]}>
          <boxGeometry args={[0.035, h, 0.035]} />
          <meshBasicMaterial {...barMat} />
        </mesh>
      </group>
      <mesh ref={runner}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * A single door
 * ------------------------------------------------------------------ */
interface DoorProps {
  door: Door
  index: number
  distance: number
  hovered: boolean
  selected: boolean
  locked: boolean
  onHover: (id: string | null) => void
  onSelect: (id: string) => void
}

function InteractiveDoor({
  door,
  index,
  distance,
  hovered,
  selected,
  locked,
  onHover,
  onSelect,
}: DoorProps) {
  const group = useRef<THREE.Group>(null)
  const hinge = useRef<THREE.Group>(null)
  const handle = useRef<THREE.Group>(null)
  const open = useRef(0)

  const x = (index - (doors.length - 1) / 2) * SPACING
  // gentle arc so the corridor recedes with real perspective depth
  const z = -Math.pow(x, 2) * 0.045
  const accent = accentHex[door.accent]

  useFrame((_, dt) => {
    const target = selected ? 1 : hovered ? 0.22 : 0
    open.current = lerp(open.current, target, clamp(dt * 3.2, 0, 0.2))
    if (hinge.current) hinge.current.rotation.y = -open.current * 1.18
    if (handle.current) handle.current.rotation.z = -open.current * 1.1
    if (group.current) {
      const push = selected ? open.current * 0.5 : hovered ? 0.12 : 0
      group.current.position.z = z + push
      group.current.position.y = lerp(group.current.position.y, hovered && !selected ? 0.03 : 0, 0.12)
    }
  })

  return (
    <group
      ref={group}
      position={[x, 0, z]}
      onPointerOver={(e) => {
        e.stopPropagation()
        if (!locked) onHover(door.id)
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation()
        if (!locked) onSelect(door.id)
      }}
    >
      {/* premium metallic frame (dark chrome) */}
      <RoundedBox
        args={[FRAME_W, FRAME_H, 0.24]}
        radius={0.07}
        smoothness={4}
        position={[0, FRAME_H / 2 + 0.02, -0.06]}
      >
        <meshStandardMaterial color="#20242b" metalness={1} roughness={0.3} envMapIntensity={1.3} />
      </RoundedBox>

      {/* brushed titanium inner lip */}
      <RoundedBox
        args={[DOOR_W + 0.12, DOOR_H + 0.14, 0.2]}
        radius={0.04}
        smoothness={3}
        position={[0, DOOR_H / 2 + 0.02, 0.04]}
      >
        <meshStandardMaterial color="#2c313a" metalness={1} roughness={0.42} envMapIntensity={1.1} />
      </RoundedBox>

      {/* softly illuminated interior revealed when the door opens */}
      <mesh position={[0, DOOR_H / 2, -0.12]}>
        <planeGeometry args={[DOOR_W - 0.02, DOOR_H - 0.02]} />
        <meshBasicMaterial color={accent} transparent opacity={selected ? 0.5 : hovered ? 0.16 : 0.05} />
      </mesh>

      {/* animated illuminated strip around the frame with travelling runner */}
      <FrameStrips
        w={DOOR_W + 0.1}
        h={DOOR_H + 0.12}
        y={DOOR_H / 2 + 0.02}
        z={0.16}
        color={accent}
        active={hovered || selected}
      />

      {/* glowing threshold */}
      <mesh position={[0, 0.05, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[DOOR_W + 0.12, 0.09]} />
        <meshBasicMaterial color={accent} transparent opacity={hovered || selected ? 0.85 : 0.3} />
      </mesh>

      {/* hinged panel */}
      <group ref={hinge} position={[-DOOR_W / 2, 0, 0.12]}>
        <group position={[DOOR_W / 2, DOOR_H / 2 + 0.02, 0]}>
          <RoundedBox args={[DOOR_W - 0.06, DOOR_H - 0.06, 0.1]} radius={0.05} smoothness={3}>
            <DoorMaterialMesh material={door.material} hovered={hovered} selected={selected} />
          </RoundedBox>

          {/* inset accent light strip on the panel */}
          <mesh position={[0, DOOR_H / 2 - 0.32, 0.06]}>
            <planeGeometry args={[DOOR_W - 0.7, 0.026]} />
            <meshBasicMaterial color={accent} transparent opacity={hovered || selected ? 1 : 0.45} />
          </mesh>

          {/* handle */}
          <group ref={handle} position={[DOOR_W / 2 - 0.24, -0.1, 0.12]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.36, 16]} />
              <meshStandardMaterial color="#cbb58b" metalness={1} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0.18, 0]}>
              <sphereGeometry args={[0.042, 16, 16]} />
              <meshStandardMaterial color="#e8d9b6" metalness={1} roughness={0.18} />
            </mesh>
          </group>
        </group>
      </group>

      {/* heading — placed directly above its own door */}
      <Html
        position={[0, FRAME_H + 0.62, 0.1]}
        center
        distanceFactor={distance}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        <div className="w-[210px] text-center">
          <div className="font-mono text-[11px] tracking-[0.32em] text-ice/85">{door.number}</div>
          <div className="mt-1 whitespace-nowrap font-display text-[17px] font-semibold leading-tight text-pearl">
            {door.title}
          </div>
          <div className="mt-0.5 text-[10px] uppercase tracking-[0.26em] text-platinum/50">
            {door.tagline}
          </div>
        </div>
      </Html>
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Per-door overhead architectural spotlight + ceiling fixture
 * ------------------------------------------------------------------ */
function OverheadSpotlight({ x, color, lit }: { x: number; color: string; lit: boolean }) {
  const light = useRef<THREE.SpotLight>(null)
  useFrame(() => {
    const l = light.current
    if (!l) return
    l.target.position.set(x, 0, 0)
    l.target.updateMatrixWorld()
  })
  return (
    <group>
      {/* ceiling fixture */}
      <mesh position={[x, 5.16, 0.6]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.12, 0.16, 20]} />
        <meshStandardMaterial color="#2a2f37" metalness={1} roughness={0.35} />
      </mesh>
      <mesh position={[x, 5.07, 0.6]}>
        <circleGeometry args={[0.11, 20]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <spotLight
        ref={light}
        position={[x, 5.05, 0.6]}
        angle={0.5}
        penumbra={0.9}
        distance={16}
        decay={1.5}
        intensity={lit ? 46 : 20}
        color={color}
      />
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Cinematic camera rig — fits all doors, then pushes toward the entrance
 * ------------------------------------------------------------------ */
function CameraRig({
  distance,
  focusX,
}: {
  distance: number
  focusX: number | null
}) {
  const cur = useRef({ x: 0, y: LOOK_Y + 0.1, z: distance })
  useEffect(() => {
    cur.current = { x: 0, y: LOOK_Y + 0.1, z: distance }
  }, [distance])

  useFrame((state) => {
    const focusing = focusX !== null
    const targetX = focusing ? focusX * 0.6 : 0
    const targetY = focusing ? LOOK_Y + 0.15 : LOOK_Y + 0.1
    const targetZ = focusing ? Math.max(distance - 3.1, 4.6) : distance
    cur.current.x = lerp(cur.current.x, targetX, 0.05)
    cur.current.y = lerp(cur.current.y, targetY, 0.05)
    cur.current.z = lerp(cur.current.z, targetZ, 0.05)
    state.camera.position.set(cur.current.x, cur.current.y, cur.current.z)
    state.camera.lookAt(targetX * 0.4, focusing ? 1.85 : LOOK_Y, 0)
  })
  return null
}

/* ------------------------------------------------------------------ *
 * Scene
 * ------------------------------------------------------------------ */
export function DoorsScene({ onSelect }: { onSelect: (id: string) => void }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  // fit the corridor to the actual canvas box (not the window) so nothing clips
  const size = useThree((s) => s.size)
  const distance = useMemo(
    () => fitDistance(size.width / Math.max(size.height, 1)),
    [size.width, size.height],
  )

  const focusX = useMemo(() => {
    const index = doors.findIndex((d) => d.id === selectedId)
    if (index < 0) return null
    return (index - (doors.length - 1) / 2) * SPACING
  }, [selectedId])

  function handleSelect(id: string) {
    if (selectedId) return
    setSelectedId(id)
    // let the door swing open and the camera glide in before routing
    window.setTimeout(() => onSelect(id), 1150)
  }

  const litId = selectedId ?? hoveredId

  return (
    <>
      <color attach="background" args={['#06070a']} />
      <fog attach="fog" args={['#06070a', 14, 34]} />
      <StudioEnvironment intensity={0.9} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[2, 6, 4]} intensity={0.35} color="#dfe7f2" />

      <CameraRig distance={distance} focusX={focusX} />

      {doors.map((door, i) => (
        <OverheadSpotlight
          key={`spot-${door.id}`}
          x={(i - (doors.length - 1) / 2) * SPACING}
          color={accentHex[door.accent]}
          lit={litId === door.id}
        />
      ))}

      {doors.map((door, i) => (
        <InteractiveDoor
          key={door.id}
          door={door}
          index={i}
          distance={distance}
          hovered={hoveredId === door.id}
          selected={selectedId === door.id}
          locked={Boolean(selectedId)}
          onHover={setHoveredId}
          onSelect={handleSelect}
        />
      ))}

      {/* softly reflecting floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]}>
        <planeGeometry args={[44, 24]} />
        <MeshReflectorMaterial
          resolution={512}
          mixBlur={1}
          mixStrength={38}
          blur={[300, 80]}
          depthScale={1.1}
          minDepthThreshold={0.3}
          maxDepthThreshold={1.3}
          roughness={0.85}
          metalness={0.6}
          color="#0a0c11"
          mirror={0.55}
        />
      </mesh>

      {/* contact shadows anchor each door to the floor */}
      <ContactShadows
        position={[0, 0.012, 0.6]}
        scale={[24, 8]}
        far={4.5}
        blur={2.4}
        opacity={0.62}
        color="#000000"
      />

      {/* architectural back wall + ceiling with light reveals */}
      <mesh position={[0, 4, -4.2]}>
        <planeGeometry args={[48, 18]} />
        <meshStandardMaterial color="#0a0c10" roughness={0.92} metalness={0.2} />
      </mesh>
      <mesh position={[0, 5.3, 2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[48, 26]} />
        <meshStandardMaterial color="#0b0d12" roughness={0.85} metalness={0.35} />
      </mesh>
      <mesh position={[0, 5.28, -1.6]}>
        <boxGeometry args={[30, 0.03, 0.06]} />
        <meshBasicMaterial color="#77bfff" transparent opacity={0.32} />
      </mesh>

      {/* side walls receding into the distance */}
      <mesh position={[-9.6, 2.4, 0]} rotation={[0, Math.PI / 2.2, 0]}>
        <planeGeometry args={[22, 8]} />
        <meshStandardMaterial color="#090b0f" roughness={0.9} metalness={0.25} />
      </mesh>
      <mesh position={[9.6, 2.4, 0]} rotation={[0, -Math.PI / 2.2, 0]}>
        <planeGeometry args={[22, 8]} />
        <meshStandardMaterial color="#090b0f" roughness={0.9} metalness={0.25} />
      </mesh>
    </>
  )
}
