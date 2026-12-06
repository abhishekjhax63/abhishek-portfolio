import { SceneCanvas } from './SceneCanvas'
import { DoorsScene } from './DoorsScene'

/**
 * The genuine 3D "corridor of doors" scene. Code-split so the three.js stack
 * is only fetched on capable (non-"lite") devices; phones and low-power
 * machines get the native swipeable card layout instead.
 */
export function DoorsStage({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <SceneCanvas camera={{ position: [0, 1.72, 10.5], fov: 42 }}>
      <DoorsScene onSelect={onSelect} />
    </SceneCanvas>
  )
}
