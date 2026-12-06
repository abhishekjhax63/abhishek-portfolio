import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ScrollSpotlight } from './components/layout/ScrollSpotlight'
import { PageTransition } from './components/layout/PageTransition'
import { Preloader } from './components/loading/Preloader'
import { AmbientBackground } from './components/three/AmbientBackground'
import { useLenis, scrollToTop } from './lib/useLenis'
import { Home } from './pages/Home'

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
      <AmbientBackground />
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
