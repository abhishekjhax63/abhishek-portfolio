import { Environment, Lightformer } from '@react-three/drei'

/**
 * Procedural studio environment built from Lightformers.
 * Gives metallic surfaces real reflections WITHOUT loading an external HDR
 * (keeps the bundle offline-safe and fast).
 */
export function StudioEnvironment({ intensity = 1 }: { intensity?: number }) {
  return (
    <Environment resolution={256} frames={1}>
      <ambientLight intensity={0.25 * intensity} />
      {/* key light */}
      <Lightformer
        intensity={2.6 * intensity}
        position={[0, 5, -9]}
        scale={[10, 10, 1]}
        color="#ffffff"
      />
      {/* cool rim */}
      <Lightformer
        intensity={2.2 * intensity}
        position={[-5, 1, -1]}
        scale={[10, 10, 1]}
        color="#77bfff"
        form="ring"
      />
      {/* warm rim */}
      <Lightformer
        intensity={2 * intensity}
        position={[5, -1, -1]}
        scale={[10, 10, 1]}
        color="#cbb58b"
        form="ring"
      />
      {/* top strip */}
      <Lightformer
        intensity={1.6 * intensity}
        position={[0, -5, 1]}
        scale={[10, 2, 1]}
        color="#dfe4ea"
      />
    </Environment>
  )
}
