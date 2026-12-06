import { useEffect, useMemo, useRef, type MutableRefObject, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { techLogos, type TechLogo } from '../../config/techLogos'
import { clamp, lerp } from '../../lib/utils'
import { StudioEnvironment } from './StudioEnvironment'

/* ------------------------------------------------------------------ *
 *  INSIDE MY MIND — a procedurally generated digital brain.
 *  Two glass hemispheres with metallic wireframes open to reveal a
 *  glowing neural network; authentic technology marks then emerge and
 *  settle into orbital paths linked to the brain by light connections.
 * ------------------------------------------------------------------ */

const REVEAL_DURATION = 3.4
const NEURAL_COUNT_HIGH = 28
const NEURAL_COUNT_LOW = 16

const RINGS = [
  { r: 2.35, tilt: 0.34, speed: 0.07, dir: 1 },
  { r: 2.95, tilt: -0.22, speed: 0.05, dir: -1 },
]

/** smooth 0→1 easing used for the staged reveal */
const ease = (x: number) => {
  const t = clamp(x, 0, 1)
  return t * t * (3 - 2 * t)
}

/** deterministic pseudo-random so the network is stable between frames */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/* ------------------------------------------------------------------ *
 * Bi-lobed shell geometry. A phi-sliced sphere half, radially folded
 * and squashed into a brain silhouette, shared by both hemispheres.
 * ------------------------------------------------------------------ */
function makeHemisphereGeometry(segments: number): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(1, segments, Math.round(segments * 0.7), 0, Math.PI)
  const pos = geo.attributes.position as THREE.BufferAttribute
  const v = new THREE.Vector3()
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i)
    const dir = v.clone().normalize()
    // folded gyri — sum of sines gives an organic, wrinkled radius
    const fold =
      0.075 * Math.sin(dir.y * 9.5 + dir.x * 3.2) * Math.cos(dir.z * 8.5) +
      0.05 * Math.sin(dir.x * 13.5) * Math.cos(dir.y * 7.5) +
      0.028 * Math.sin(dir.z * 17)
    v.copy(dir.multiplyScalar(1 + fold))
    // silhouette: longer front-to-back, slightly flatter vertically
    v.x *= 1.24
    v.y *= 0.96
    v.z *= 1.04
    pos.setXYZ(i, v.x, v.y, v.z)
  }
  geo.computeVertexNormals()
  return geo
}

/* ------------------------------------------------------------------ *
 * Canvas textures — a 24×24 brand mark drawn onto a glass disc, and a
 * soft radial sprite used for neural pulses.
 * ------------------------------------------------------------------ */
function makeBadgeTexture(path: string): THREE.CanvasTexture {
  const S = 192
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d') as CanvasRenderingContext2D
  const cx = S / 2
  const g = ctx.createRadialGradient(S * 0.38, S * 0.3, 6, cx, cx, S * 0.6)
  g.addColorStop(0, 'rgba(255,255,255,0.32)')
  g.addColorStop(0.45, 'rgba(150,170,192,0.15)')
  g.addColorStop(1, 'rgba(8,11,16,0.66)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(cx, cx, S * 0.45, 0, Math.PI * 2)
  ctx.fill()
  ctx.lineWidth = S * 0.018
  ctx.strokeStyle = 'rgba(206,220,234,0.5)'
  ctx.beginPath()
  ctx.arc(cx, cx, S * 0.45, 0, Math.PI * 2)
  ctx.stroke()
  ctx.lineWidth = S * 0.012
  ctx.strokeStyle = 'rgba(255,255,255,0.6)'
  ctx.beginPath()
  ctx.arc(cx, cx, S * 0.45, Math.PI * 1.12, Math.PI * 1.88)
  ctx.stroke()
  ctx.save()
  ctx.translate(cx, cx)
  const s = (S * 0.52) / 24
  ctx.scale(s, s)
  ctx.translate(-12, -12)
  ctx.fillStyle = '#eef3f8'
  ctx.fill(new Path2D(path))
  ctx.restore()
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function makeGlowTexture(): THREE.CanvasTexture {
  const S = 64
  const c = document.createElement('canvas')
  c.width = c.height = S
  const ctx = c.getContext('2d') as CanvasRenderingContext2D
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(190,215,245,0.6)')
  g.addColorStop(1, 'rgba(120,160,220,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/* ------------------------------------------------------------------ *
 * Neural network inside the brain
 * ------------------------------------------------------------------ */
function useNeuralNetwork(count: number) {
  return useMemo(() => {
    const rnd = mulberry32(20241207)
    const pts: THREE.Vector3[] = []
    for (let i = 0; i < count; i++) {
      let p = new THREE.Vector3()
      // rejection-sample a point inside the brain ellipsoid
      for (let k = 0; k < 12; k++) {
        p = new THREE.Vector3(rnd() * 2 - 1, rnd() * 2 - 1, rnd() * 2 - 1)
        if (p.lengthSq() <= 1) break
      }
      p.multiply(new THREE.Vector3(1.24, 0.96, 1.04)).multiplyScalar(0.82)
      pts.push(p)
    }
    const segments: number[] = []
    pts.forEach((p, i) => {
      let best = -1
      let bestD = Infinity
      let second = -1
      let secondD = Infinity
      pts.forEach((q, j) => {
        if (i === j) return
        const d = p.distanceToSquared(q)
        if (d < bestD) {
          second = best
          secondD = bestD
          best = j
          bestD = d
        } else if (d < secondD) {
          second = j
          secondD = d
        }
      })
      if (best >= 0) segments.push(p.x, p.y, p.z, pts[best].x, pts[best].y, pts[best].z)
      if (second >= 0) segments.push(p.x, p.y, p.z, pts[second].x, pts[second].y, pts[second].z)
    })
    const nodePositions = new Float32Array(pts.length * 3)
    pts.forEach((p, i) => {
      nodePositions[i * 3] = p.x
      nodePositions[i * 3 + 1] = p.y
      nodePositions[i * 3 + 2] = p.z
    })
    return { segments: new Float32Array(segments), nodes: nodePositions }
  }, [count])
}

/* ------------------------------------------------------------------ *
 * One glass hemisphere + metallic wireframe + fissure rim.
 * ------------------------------------------------------------------ */
function Hemisphere({
  side,
  geo,
  wireGeo,
  groupRef,
  matRef,
  wireMatRef,
}: {
  side: 'left' | 'right'
  geo: THREE.BufferGeometry
  wireGeo: THREE.BufferGeometry
  groupRef: RefObject<THREE.Group | null>
  matRef: RefObject<THREE.MeshPhysicalMaterial | null> | null
  wireMatRef: RefObject<THREE.MeshBasicMaterial | null> | null
}) {
  const sign = side === 'left' ? -1 : 1
  return (
    <group ref={groupRef} position={[sign * 0.16, 0, 0]}>
      <mesh geometry={geo} rotation={[0, sign * (Math.PI / 2), 0]}>
        <meshPhysicalMaterial
          ref={matRef ?? undefined}
          color="#bcd6f2"
          transparent
          opacity={0.18}
          roughness={0.08}
          metalness={0.12}
          envMapIntensity={2.1}
          emissive="#3f6ea8"
          emissiveIntensity={0.2}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh geometry={wireGeo} rotation={[0, sign * (Math.PI / 2), 0]} scale={1.004}>
        <meshBasicMaterial
          ref={wireMatRef ?? undefined}
          color="#8fb6dd"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
      {/* metallic rim along the longitudinal fissure */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.02, 0.014, 8, 64]} />
        <meshStandardMaterial color="#c9d4e0" metalness={1} roughness={0.28} envMapIntensity={1.6} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * The brain
 * ------------------------------------------------------------------ */
function Brain({
  progress,
  energy,
  nodeCount,
}: {
  progress: MutableRefObject<number>
  energy: number
  nodeCount: number
}) {
  const glass = useRef<THREE.MeshPhysicalMaterial>(null)
  const wire = useRef<THREE.MeshBasicMaterial>(null)
  const shell = useRef<THREE.Group>(null)
  const left = useRef<THREE.Group>(null)
  const right = useRef<THREE.Group>(null)
  const core = useRef<THREE.Mesh>(null)
  const netLines = useRef<THREE.LineSegments>(null)
  const netNodes = useRef<THREE.Points>(null)

  const geo = useMemo(() => makeHemisphereGeometry(44), [])
  const wireGeo = useMemo(() => makeHemisphereGeometry(16), [])
  const net = useNeuralNetwork(nodeCount)

  useEffect(() => () => {
    geo.dispose()
    wireGeo.dispose()
  }, [geo, wireGeo])

  useFrame((state, dt) => {
    const p = progress.current
    const lum = ease(p / 0.38)
    const sep = ease((p - 0.18) / 0.42)
    const netIn = ease((p - 0.4) / 0.34)

    if (glass.current) {
      glass.current.opacity = 0.1 + lum * 0.2
      glass.current.emissiveIntensity = lum * 0.35 + (energy - 1) * 0.35
    }
    if (wire.current) wire.current.opacity = 0.06 + lum * 0.16
    if (core.current) {
      const s = 0.5 + netIn * 0.28
      core.current.scale.setScalar(s * (1 + Math.sin(state.clock.elapsedTime * 2) * 0.04))
      const m = core.current.material as THREE.MeshBasicMaterial
      m.opacity = netIn * (0.5 + (energy - 1) * 0.4)
    }
    if (netLines.current) {
      const m = netLines.current.material as THREE.LineBasicMaterial
      m.opacity = netIn * (0.35 + Math.sin(state.clock.elapsedTime * 1.6) * 0.12 + (energy - 1) * 0.4)
    }
    if (netNodes.current) {
      const m = netNodes.current.material as THREE.PointsMaterial
      m.opacity = netIn * (0.7 + (energy - 1) * 0.3)
    }
    if (shell.current) shell.current.rotation.y += dt * 0.12
    if (left.current) left.current.position.x = -0.16 - sep * 0.42
    if (right.current) right.current.position.x = 0.16 + sep * 0.42
  })

  return (
    <group ref={shell} rotation={[0.12, -0.2, 0.06]} scale={1.05}>
      <Hemisphere side="left" geo={geo} wireGeo={wireGeo} groupRef={left} matRef={glass} wireMatRef={wire} />
      <Hemisphere side="right" geo={geo} wireGeo={wireGeo} groupRef={right} matRef={null} wireMatRef={null} />

      {/* inner core glow */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.55, 2]} />
        <meshBasicMaterial color="#7fb2ff" transparent opacity={0.2} depthWrite={false} />
      </mesh>

      {/* neural network */}
      <lineSegments ref={netLines} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.segments, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#8fc4ff"
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points ref={netNodes} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[net.nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#cfe6ff"
          size={0.075}
          sizeAttenuation
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Orbiting technology logos + light connections + neural pulses
 * ------------------------------------------------------------------ */
interface OrbitProps {
  progress: MutableRefObject<number>
  activeCategory: string
  selectedTech: string | null
  hoveredRef: MutableRefObject<string | null>
  onSelectTech: (id: string) => void
}

function TechOrbit({ progress, activeCategory, selectedTech, hoveredRef, onSelectTech }: OrbitProps) {
  const badgeTex = useMemo(() => techLogos.map((t) => makeBadgeTexture(t.path)), [])
  const glowTex = useMemo(() => makeGlowTexture(), [])
  useEffect(
    () => () => {
      badgeTex.forEach((t) => t.dispose())
      glowTex.dispose()
    },
    [badgeTex, glowTex],
  )

  const groups = useRef<Array<THREE.Group | null>>([])
  const badgeMats = useRef<Array<THREE.MeshBasicMaterial | null>>([])
  const scales = useRef<number[]>(techLogos.map(() => 0))
  const cc = useMemo(() => new THREE.Color(), [])

  const lineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(techLogos.length * 6), 3))
    return g
  }, [])
  const pulseGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(techLogos.length * 3), 3))
    return g
  }, [])
  useEffect(
    () => () => {
      lineGeo.dispose()
      pulseGeo.dispose()
    },
    [lineGeo, pulseGeo],
  )

  const ringCounts = useMemo(() => {
    const half = Math.ceil(techLogos.length / 2)
    return [techLogos.slice(0, half).length, techLogos.slice(half).length]
  }, [])

  const computePos = (i: number, t: number, out: THREE.Vector3) => {
    const ring = i < ringCounts[0] ? 0 : 1
    const within = ring === 0 ? i : i - ringCounts[0]
    const count = ring === 0 ? ringCounts[0] : ringCounts[1]
    const cfg = RINGS[ring]
    const a = (within / count) * Math.PI * 2 + t * cfg.speed * cfg.dir
    const r = cfg.r
    const x = Math.cos(a) * r
    const yy = Math.sin(a) * r
    out.set(x, yy * Math.cos(cfg.tilt), yy * Math.sin(cfg.tilt))
    return out
  }

  const tmp = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const p = progress.current
    const hoveredTech = hoveredRef.current
    const lineArr = lineGeo.attributes.position.array as Float32Array
    const pulseArr = pulseGeo.attributes.position.array as Float32Array
    const emerge = ease((p - 0.52) / 0.48)

    techLogos.forEach((logo, i) => {
      const target = computePos(i, t, tmp)
      const g = groups.current[i]
      if (g) {
        // fly out of the brain into the orbital path
        g.position.set(target.x * emerge, target.y * emerge, target.z * emerge)
        g.lookAt(state.camera.position)
        const isActive =
          selectedTech === logo.id || hoveredTech === logo.id || activeCategory === logo.category
        const wanted = (selectedTech === logo.id ? 1.3 : hoveredTech === logo.id ? 1.16 : isActive ? 1.08 : 1) * emerge
        scales.current[i] = lerp(scales.current[i], wanted, 0.12)
        g.scale.setScalar(Math.max(0.0001, scales.current[i]))
      }
      const mat = badgeMats.current[i]
      if (mat) {
        const hot = selectedTech === logo.id || hoveredTech === logo.id || activeCategory === logo.category
        cc.set(hot ? logo.color : '#c3ced9')
        mat.color.lerp(cc, 0.14)
      }
      // light connection: brain → logo
      lineArr[i * 6] = 0
      lineArr[i * 6 + 1] = 0
      lineArr[i * 6 + 2] = 0
      lineArr[i * 6 + 3] = target.x * emerge
      lineArr[i * 6 + 4] = target.y * emerge
      lineArr[i * 6 + 5] = target.z * emerge
      // travelling neural pulse
      const phase = ((t * 0.42 + i / techLogos.length) % 1)
      const pr = ease(phase)
      pulseArr[i * 3] = target.x * emerge * pr
      pulseArr[i * 3 + 1] = target.y * emerge * pr
      pulseArr[i * 3 + 2] = target.z * emerge * pr
    })

    lineGeo.attributes.position.needsUpdate = true
    pulseGeo.attributes.position.needsUpdate = true
  })

  return (
    <group>
      <lineSegments geometry={lineGeo} frustumCulled={false}>
        <lineBasicMaterial
          color="#6fa8ff"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points geometry={pulseGeo} frustumCulled={false}>
        <pointsMaterial
          map={glowTex}
          color="#dbeaff"
          size={0.34}
          sizeAttenuation
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {techLogos.map((logo: TechLogo, i) => (
        <group
          key={logo.id}
          ref={(el) => {
            groups.current[i] = el
          }}
        >
          <mesh position={[0, 0, -0.03]}>
            <circleGeometry args={[0.34, 40]} />
            <meshBasicMaterial color="#0a0f16" transparent opacity={0.7} depthWrite={false} />
          </mesh>
          <mesh>
            <planeGeometry args={[0.66, 0.66]} />
            <meshBasicMaterial
              ref={(el) => {
                badgeMats.current[i] = el
              }}
              map={badgeTex[i]}
              transparent
              toneMapped={false}
              depthWrite={false}
            />
          </mesh>
          <mesh
            position={[0, 0, 0.01]}
            onPointerOver={(e) => {
              e.stopPropagation()
              hoveredRef.current = logo.id
            }}
            onPointerOut={() => {
              hoveredRef.current = null
            }}
            onClick={(e) => {
              e.stopPropagation()
              onSelectTech(logo.id)
            }}
          >
            <planeGeometry args={[0.72, 0.72]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/* ------------------------------------------------------------------ *
 * Scene
 * ------------------------------------------------------------------ */
export interface BrainSceneProps {
  reveal: boolean
  activeCategory: string
  selectedTech: string | null
  onSelectTech: (id: string) => void
  quality?: 'high' | 'low'
}

export function BrainScene({ reveal, activeCategory, selectedTech, onSelectTech, quality = 'high' }: BrainSceneProps) {
  const progress = useRef(0)
  const hovered = useRef<string | null>(null)

  useFrame((_, dt) => {
    if (reveal) progress.current = Math.min(1, progress.current + dt / REVEAL_DURATION)
  })

  const energy = useMemo(() => 1 + (selectedTech ? 0.9 : 0), [selectedTech])
  const nodeCount = quality === 'low' ? NEURAL_COUNT_LOW : NEURAL_COUNT_HIGH

  return (
    <>
      <color attach="background" args={['#05070c']} />
      <StudioEnvironment intensity={1} />
      <ambientLight intensity={0.32} />
      <pointLight position={[3, 3, 4]} intensity={38} color="#4a7bff" distance={18} />
      <pointLight position={[-3.5, -1.5, 2.5]} intensity={26} color="#8b5cf6" distance={18} />
      <directionalLight position={[0, 4, 6]} intensity={0.4} color="#dfe9f7" />

      <Brain progress={progress} energy={energy} nodeCount={nodeCount} />
      <TechOrbit
        progress={progress}
        activeCategory={activeCategory}
        selectedTech={selectedTech}
        hoveredRef={hovered}
        onSelectTech={onSelectTech}
      />
    </>
  )
}
