import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollSpotlight } from './components/layout/ScrollSpotlight'
import { AmbientLighting } from './components/layout/AmbientLighting'
import { PageTransition } from './components/layout/PageTransition'
import { Preloader } from './components/loading/Preloader'
import { useLenis, scrollToTop } from './lib/useLenis'
import { isLiteProfile } from './lib/useDeviceInfo'
import { Home } from './pages/Home'

/* The WebGL environment pulls in the whole three.js stack (~1 MB) — it is
   deliberately deferred until after first paint so hero content wins. */
const AmbientBackground = lazy(() =>
  import('./components/three/AmbientBackground').then((m) => ({
    default: m.AmbientBackground,
  })),
)

const CaseStudy = lazy(() =>
  import('./pages/CaseStudy').then((m) => ({ default: m.CaseStudy })),
)
const DoorExperience = lazy(() =>
  import('./pages/DoorExperience').then((m) => ({ default: m.DoorExperience })),
)
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

const INTRO_KEY = 'aj-intro-played'

export default function App() {
  useLenis()
  const location = useLocation()
  const [introDone, setIntroDone] = useState(
    () => typeof sessionStorage !== 'undefined' && sessionStorage.getItem(INTRO_KEY) === '1',
  )
  // Mount the WebGL background only once the main thread is idle.
  const [showAmbient, setShowAmbient] = useState(false)

  useEffect(() => {
    // The WebGL ambient stack is ~1 MB (three.js). On low-powered devices
    // (mobile UA, ≤4 cores or ≤4 GB — the same "lite" profile applied by the
    // pre-paint script) we skip it entirely: the identical gradient painted
    // below already fills the background, so there is no visual regression,
    // only a much lighter, smoother experience.
    if (isLiteProfile()) return

    const idle = window.requestIdleCallback
    if (typeof idle === 'function') {
      const id = idle(() => setShowAmbient(true), { timeout: 2000 })
      return () => window.cancelIdleCallback?.(id)
    }
    const timer = window.setTimeout(() => setShowAmbient(true), 900)
    return () => window.clearTimeout(timer)
  }, [])

  function finishIntro() {
    sessionStorage.setItem(INTRO_KEY, '1')
    setIntroDone(true)
  }

  // scroll to top on route change
  useEffect(() => {
    scrollToTop(true)
  }, [location.pathname])

  return (
    <div className="relative min-h-screen bg-obsidian text-pearl">
      {/* Instantly-painted ambient base — the deferred WebGL layer fades in
          over this identical gradient, so there is never a blank flash. */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(125%_95%_at_72%_-12%,#121821_0%,#08090b_56%,#050608_100%)]"
      />
      {showAmbient && (
        <Suspense fallback={null}>
          <AmbientBackground />
        </Suspense>
      )}
      <AmbientLighting />
      <ScrollSpotlight />
      <ScrollProgress />

      {!introDone && <Preloader onComplete={finishIntro} />}

      <div className="relative z-10">
        <Navbar />

        <AnimatePresence mode="wait">
          <Suspense fallback={null}>
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <Home introReady={introDone} />
                  </PageTransition>
                }
              />
              <Route
                path="/work/:projectId"
                element={
                  <PageTransition>
                    <CaseStudy />
                  </PageTransition>
                }
              />
              <Route
                path="/door/:doorId"
                element={
                  <PageTransition>
                    <DoorExperience />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <NotFound />
                  </PageTransition>
                }
              />
            </Routes>
          </Suspense>
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  )
}
