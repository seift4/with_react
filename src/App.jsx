import { useEffect } from 'react'
import initEngine from './engine'

// Always-present layers
import Backdrop from './components/layout/Backdrop'
import Header from './components/layout/Header'
import MobileMenu from './components/layout/MobileMenu'
import PageCurtain from './components/layout/PageCurtain'
import ThemeSwitch from './components/layout/ThemeSwitch'

// Pages (each one is a "view"; the engine shows one at a time based on the URL hash)
import HomePage from './pages/HomePage'            // (empty hash / #top, #work, #about, #contact)
import AboutPage from './pages/AboutPage'          // #about-me
import WorksPage from './pages/WorksPage'          // #works
import ContactPage from './pages/ContactPage'      // #contact-me
import CaseStudyPage from './pages/CaseStudyPage'  // #case-1 … #case-5

/**
 * App – puts everything together and starts the animation engine once.
 * Order matters a little: the engine reads the page from the DOM after React has rendered it.
 */
export default function App() {
  useEffect(() => {
    if (window.__engineStarted) return // safety: never start twice
    window.__engineStarted = true
    // setTimeout: start AFTER React finished its own work (case pages render through flushSync)
    setTimeout(initEngine, 0)
  }, [])

  return (
    <>
      <Backdrop />
      <HomePage />
      <Header />
      <MobileMenu />
      <PageCurtain />
      <AboutPage />
      <WorksPage />
      <ContactPage />
      <CaseStudyPage />
      <ThemeSwitch />
    </>
  )
}
