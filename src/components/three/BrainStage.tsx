import { SceneCanvas } from './SceneCanvas'
import { BrainScene } from './BrainScene'

/**
 * "Inside My Mind" — the procedural 3D neural brain scene. Like the corridor,
 * the three.js stack is code-split and only fetched on capable devices; phones
 * and low-power machines get the logo grid + skills panel instead.
 */
export function BrainStage({
  reveal,
  activeCategory,
  selectedTech,
  onSelectTech,
  quality = 'high',
}: {
  reveal: boolean
  activeCategory: string
  selectedTech: string | null
  onSelectTech: (id: string) => void
  quality?: 'high' | 'low'
}) {
  return (
    <SceneCanvas camera={{ position: [0, 0.32, 6.4], fov: 42 }}>
      <BrainScene
        reveal={reveal}
        activeCategory={activeCategory}
        selectedTech={selectedTech}
        onSelectTech={onSelectTech}
        quality={quality}
      />
    </SceneCanvas>
  )
}
