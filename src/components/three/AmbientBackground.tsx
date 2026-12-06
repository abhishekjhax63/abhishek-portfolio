import { AmbientScene } from './AmbientScene'
import { SceneCanvas } from './SceneCanvas'
import { useDeviceInfo } from '../../lib/useDeviceInfo'

/**
 * Persistent cinematic 3D environment behind the entire site.
 * Fixed full-viewport canvas that never intercepts pointer events,
 * so text, photographs and buttons always stay fully usable.
 */
export function AmbientBackground() {
  const { reducedMotion } = useDeviceInfo()

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* deep atmospheric base */}
      <div className="absolute inset-0 bg-[radial-gradient(125%_95%_at_72%_-12%,#121821_0%,#08090b_56%,#050608_100%)]" />

      {!reducedMotion && (
        <div className="absolute inset-0 opacity-90">
          <SceneCanvas camera={{ position: [0, 0, 9], fov: 45 }}>
            <AmbientScene />
          </SceneCanvas>
        </div>
      )}

      {/* soft vignettes keep foreground content legible */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-obsidian/95 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-obsidian/90 to-transparent" />
    </div>
  )
}
