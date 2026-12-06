/** Tiny className combiner (no external dep). */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

/** Clamp a number between min and max. */
export function clamp(v: number, min: number, max: number): number {
  return Math.min(Math.max(v, min), max)
}

/** Linear interpolation. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

/** Map a value from one range to another (optionally clamped). */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  shouldClamp = true,
): number {
  const t = (value - inMin) / (inMax - inMin)
  const v = outMin + (outMax - outMin) * (shouldClamp ? clamp(t, 0, 1) : t)
  return v
}

/** Format seconds into a padded number for the preloader counter. */
export function pad(n: number, len = 2): string {
  return n.toString().padStart(len, '0')
}
