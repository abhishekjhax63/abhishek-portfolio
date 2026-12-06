import { useEffect, useState } from 'react'

export type DeviceTier = 'high' | 'low' | 'mobile'

/**
 * Synchronous read of the pre-paint performance profile written by the inline
 * script in index.html (mobile UA, ≤4 cores or ≤4 GB memory ⇒ "lite").
 * Safe to call during the very first render, so heavy WebGL chunks can be
 * skipped before they are ever requested.
 */
export function isLiteProfile(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.perf === 'lite'
}

interface DeviceInfo {
  tier: DeviceTier
  reducedMotion: boolean
  webgl: boolean
  isTouch: boolean
  isMobile: boolean
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

function detectTier(): DeviceTier {
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  if (isMobile) return 'mobile'
  const cores = navigator.hardwareConcurrency ?? 4
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8
  if (cores <= 4 || mem <= 4) return 'low'
  return 'high'
}

/**
 * Runtime device capability profile used to adapt the 3D experience:
 * adaptive DPR, particle counts, and graceful fallbacks.
 */
export function useDeviceInfo(): DeviceInfo {
  const [info, setInfo] = useState<DeviceInfo>({
    tier: 'high',
    reducedMotion: false,
    webgl: true,
    isTouch: false,
    isMobile: false,
  })

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    setInfo({
      tier: detectTier(),
      reducedMotion,
      webgl: detectWebGL(),
      isTouch,
      isMobile,
    })
  }, [])

  return info
}
