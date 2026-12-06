/**
 * SECTION-DRIVEN CINEMATIC LIGHTING
 * ---------------------------------------------------------------
 * Pure CSS lighting environment that sits behind all content:
 * drifting aurora volumes, layered depth planes and thin
 * architectural lines. It is intentionally DOM-only so it renders
 * on every device — including the "lite" mobile profile where the
 * WebGL ambient stack is skipped. The active palette is swapped by
 * `ScrollSpotlight` through `html[data-light]` (scroll + viewport
 * visibility only, never the cursor).
 */
export function AmbientLighting() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="ambient-lighting">
        <div className="ambient-plane ambient-plane-far" />
        <div className="ambient-aurora ambient-aurora-a" />
        <div className="ambient-aurora ambient-aurora-b" />
        <div className="ambient-plane ambient-plane-near" />
        <div className="ambient-lines" />
      </div>
    </div>
  )
}
