import { Suspense, type ReactNode } from 'react'
import { Canvas, type CanvasProps } from '@react-three/fiber'
import { cn } from '../../lib/utils'
import { useDeviceInfo } from '../../lib/useDeviceInfo'
import { useInViewport, usePageVisible } from '../../lib/useInViewport'

interface SceneCanvasProps {
  children: ReactNode
  className?: string
  camera?: CanvasProps['camera']
  /** pause rendering when off-screen / tab hidden (default true) */
  pauseOffscreen?: boolean
  fallback?: ReactNode
  gl?: CanvasProps['gl']
}

/**
 * Shared WebGL canvas wrapper.
 *  - Pauses the render loop when out of view or when the tab is hidden.
 *  - Adaptive DPR + conservative GL settings for mobile GPUs.
 *  - Renders a designed fallback when WebGL is unavailable.
 */
export function SceneCanvas({
  children,
  className,
  camera = { position: [0, 0, 6], fov: 42 },
  pauseOffscreen = true,
  fallback,
  gl,
}: SceneCanvasProps) {
  const { webgl, tier } = useDeviceInfo()
  const { ref, inView } = useInViewport<HTMLDivElement>()
  const pageVisible = usePageVisible()

  const active = !pauseOffscreen || (inView && pageVisible)
  const maxDpr = tier === 'high' ? 1.8 : 1.35

  if (!webgl) {
    return (
      <div
        ref={ref}
        className={cn('relative h-full w-full', className)}
        aria-hidden="true"
      >
        {fallback ?? (
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_10%,#1a2029_0%,#0a0c10_55%,#050608_100%)]" />
        )}
      </div>
    )
  }

  return (
    <div ref={ref} className={cn('relative h-full w-full', className)} aria-hidden="true">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, maxDpr]}
        camera={camera}
        gl={{
          antialias: tier !== 'mobile',
          alpha: true,
          powerPreference: 'high-performance',
          ...gl,
        }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  )
}
