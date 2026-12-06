import { ArrowUpRight } from 'lucide-react'
import { MonogramMark } from '../ui/MonogramMark'
import { site, availableSocials, has } from '../../config/site'
import { scrollToSection } from '../../lib/useLenis'

export function Footer() {
  return (
    <footer className="relative px-5 pb-10 pt-20 sm:px-8">
      <span aria-hidden className="section-rule section-rule-glow absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-8xl">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl glass edge-light">
                <MonogramMark className="h-6 w-6" />
              </span>
              <div>
                <div className="font-display text-lg font-semibold text-pearl">{site.name}</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-platinum/50">
                  Developer. Designer. Builder.
                </div>
              </div>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-platinum/60">
              Building technology with purpose.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-platinum/40">
                Explore
              </div>
              <ul className="space-y-1 text-sm text-platinum/70">
                {[
                  ['About', '#about'],
                  ['Projects', '#work'],
                  ['Skills', '#skills'],
                  ['Journey', '#journey'],
                  ['Contact', '#contact'],
                ].map(([label, target]) => (
                  <li key={label}>
                    <button
                      onClick={() => scrollToSection(target)}
                      className="inline-flex min-h-11 items-center transition-colors hover:text-pearl"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-4 text-[10px] uppercase tracking-[0.3em] text-platinum/40">
                Connect
              </div>
              <ul className="space-y-1 text-sm text-platinum/70">
                {availableSocials.filter((s) => s.id !== 'email').map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-pearl"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
                {has(site.contact.email) && (
                  <li>
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="inline-flex min-h-11 items-center hover:text-pearl"
                    >
                      Email
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 text-[11px] uppercase tracking-[0.24em] text-platinum/40 sm:flex-row sm:items-center">
          <span>
            © 2026 {site.name}. All rights reserved.
          </span>
          <span>Designed with creativity. Built with curiosity.</span>
          <button
            onClick={() => scrollToSection('#top')}
            className="inline-flex min-h-11 items-center transition-colors hover:text-pearl"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
