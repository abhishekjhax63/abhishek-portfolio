import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { site } from '../../config/site'
import { cn } from '../../lib/utils'
import { scrollToSection } from '../../lib/useLenis'

const NAV = [
  { label: 'Home', target: '#top' },
  { label: 'About', target: '#about' },
  { label: 'Projects', target: '#work' },
  { label: 'Skills', target: '#skills' },
  { label: 'Journey', target: '#journey' },
  { label: 'Contact', target: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#top')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(`#${visible.target.id}`)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    )
    const sections = NAV.map((item) => document.querySelector(item.target)).filter(
      (section): section is Element => Boolean(section),
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  function go(target: string) {
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => scrollToSection(target), 120)
    } else {
      scrollToSection(target)
    }
  }

  // lock body scroll while mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-[80] transition-all duration-500',
          scrolled ? 'py-3' : 'py-5',
        )}
      >
        <div className="mx-auto flex max-w-8xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => go('#top')}
            className="group flex min-h-11 items-center gap-3"
            aria-label="Abhishek Jha — home"
          >
            <span className="profile-avatar-ring relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full p-[2px] transition-transform duration-500 group-hover:scale-105">
              <img
                src={site.portrait}
                alt=""
                className="relative z-10 h-full w-full rounded-full border border-white/35 object-cover"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-[3px] z-20 rounded-full bg-[linear-gradient(145deg,rgba(255,255,255,0.35),transparent_42%,rgba(255,255,255,0.06))]"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="whitespace-nowrap font-display text-[11px] font-semibold tracking-wide text-pearl sm:text-[13px]">
                {site.name}
              </span>
              <span className="mt-1 hidden text-[9px] uppercase tracking-[0.28em] text-platinum/50 sm:block">
                Creative Developer
              </span>
            </span>
          </button>

          {/* desktop nav */}
          <nav className="hidden items-center gap-1 rounded-full glass edge-light px-2 py-1.5 lg:flex">
            {NAV.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item.target)}
                aria-current={active === item.target ? 'location' : undefined}
                className={cn(
                  'group relative rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-pearl',
                  active === item.target ? 'text-pearl' : 'text-platinum/65',
                )}
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  className={cn(
                    'absolute inset-x-3 bottom-1 h-px origin-left bg-gradient-to-r from-ice to-transparent transition-transform duration-500 ease-premium',
                    active === item.target ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  )}
                />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => go('#contact')}
              className="hidden rounded-full bg-[linear-gradient(180deg,#f7f8fa,#b7bec7)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-transform duration-300 hover:scale-[1.03] active:scale-95 sm:inline-flex"
            >
              Let's Talk
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl glass edge-light text-pearl lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[95] flex flex-col bg-obsidian/95 backdrop-blur-xl lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <div className="flex items-center gap-3">
                <img
                  src={site.portrait}
                  alt=""
                  className="profile-avatar-ring h-9 w-9 rounded-full border border-white/40 object-cover p-[2px]"
                />
                <span className="font-display text-sm font-semibold">{site.name}</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-xl glass edge-light"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-6">
              {NAV.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => go(item.target)}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-baseline justify-between border-b border-white/[0.08] py-4 text-left"
                >
                  <span className="font-display text-3xl font-medium text-pearl">{item.label}</span>
                  <span className="font-mono text-[10px] tracking-widest text-ice/60">
                    0{i + 1}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="px-6 pb-10 text-[11px] uppercase tracking-[0.3em] text-platinum/40">
              {site.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
