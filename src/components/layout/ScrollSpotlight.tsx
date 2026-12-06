import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'

/**
 * SCROLL-CONTROLLED FOCUS LIGHTING
 * ---------------------------------------------------------------
 * A fixed, cinematic studio spotlight that illuminates whichever
 * section is currently active in the viewport. Position is driven
 * purely by scroll position + section visibility (IntersectionObserver)
 * — never by the cursor or any mouse movement. The write happens
 * straight to a CSS custom property each frame, so there are no
 * React re-renders and no jumps.
 */
export function ScrollSpotlight() {
  const { pathname } = useLocation()
  const reduced = useReducedMotion()
  const layer = useRef<HTMLDivElement>(null)
  const best = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (reduced) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'))
    if (!sections.length) return

    const ratios = new Map<Element, number>()
    let raf = 0

    const apply = () => {
      raf = 0
      const el = best.current
      const node = layer.current
      if (!el || !node) return
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2
      const vh = (center / window.innerHeight) * 100
      const clamped = Math.min(88, Math.max(12, vh))
      node.style.setProperty('--spot-y', `${clamped}vh`)
    }

    const schedule = () => {
      if (raf) return
      raf = requestAnimationFrame(apply)
    }

    const pick = () => {
      let winner: HTMLElement | null = null
      let high = 0
      for (const s of sections) {
        const r = ratios.get(s) ?? 0
        if (r > high) {
          high = r
          winner = s
        }
      }
      if (winner && high >= 0.12) best.current = winner
      schedule()
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) ratios.set(e.target, e.intersectionRatio)
        pick()
      },
      { threshold: [0, 0.12, 0.3, 0.5, 0.75, 1] },
    )
    sections.forEach((s) => io.observe(s))

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    pick()

    return () => {
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname, reduced])

  if (reduced) return null

  return (
    <div
      ref={layer}
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      <div className="cine-spot" />
      <div className="cine-spot cine-spot-warm" style={{ marginTop: '3.5vh' }} />
      <div className="cine-beam left-[16%]" data-revealed="true" />
      <div className="cine-beam right-[14%] hidden scale-x-[-1] md:block" data-revealed="true" />
    </div>
  )
}
