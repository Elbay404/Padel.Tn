import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CustomCursor } from './components/ui/CustomCursor'
import { PreferencesSync } from './components/layout/PreferencesSync'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { PageShell } from './components/layout/PageShell'
import { FloatingDock } from './components/layout/FloatingDock'
import { LoadingScreen } from './components/layout/LoadingScreen'
import { Home } from './pages/Home'
import { Courts } from './pages/Courts'
import { Booking } from './pages/Booking'
import { FindMatch } from './pages/FindMatch'
import { MyReservations } from './pages/MyReservations'
import { Contact } from './pages/Contact'
import { usePreferencesStore } from './store/usePreferencesStore'

const SESSION_KEY = 'arena_tn_loaded_session'

function AnimatedRoutes() {
  const location = useLocation()
  const reducedMotion = usePreferencesStore((s) => s.reducedMotion)
  const t = reducedMotion ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
        transition={t}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/courts" element={<Courts />} />
          <Route path="/book/:courtId" element={<Booking />} />
          <Route path="/find-match" element={<FindMatch />} />
          <Route path="/my-reservations" element={<MyReservations />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function AppInner() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <FloatingDock />
    </div>
  )
}

export default function App() {
  const [booted, setBooted] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1')

  const finishBoot = () => {
    sessionStorage.setItem(SESSION_KEY, '1')
    setBooted(true)
  }

  return (
    <BrowserRouter>
      <PreferencesSync />
      <CustomCursor />
      <PageShell>
        {!booted ? <LoadingScreen onComplete={finishBoot} /> : <AppInner />}
      </PageShell>
    </BrowserRouter>
  )
}
