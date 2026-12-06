import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.4em] text-ice/70">404</div>
      <h1 className="metal-text mt-4 font-display text-[clamp(2.5rem,10vw,7rem)] font-semibold leading-none">
        Off the map.
      </h1>
      <p className="mt-6 max-w-md text-sm text-platinum/60">
        This page took a different path. Let's get you back to the experience.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-[linear-gradient(180deg,#f7f8fa,#b7bec7)] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian"
      >
        Return Home
      </Link>
    </section>
  )
}
