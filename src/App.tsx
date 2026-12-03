import { Suspense, useCallback, useEffect, useState, type ReactNode } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Cursor } from './components/Cursor'
import { Loader } from './components/Loader'
import { Symbol } from './components/Brand'
import { IntroContext, easeQuart } from './lib/intro'
import { initLenis, lockScroll, refreshScroll, scrollToTop } from './lib/scroll'
import Home from './pages/Home'

import Stock from './pages/Stock'
import CarPage from './pages/CarPage'
import TestDrive from './pages/TestDrive'
import Contacts from './pages/Contacts'
import NotFound from './pages/NotFound'

const titles: Record<string, string> = {
  '/': 'MiraSerra · Carros com caráter.',
  '/stock': 'Stock · MiraSerra',
  '/test-drive': 'Marca test drive · MiraSerra',
  '/contactos': 'Contactos · MiraSerra',
}

function Page({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-ink"
        style={{ originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.65, ease: easeQuart }}
      >
        <div className="absolute inset-x-0 top-0 h-[3px] bg-sun" />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[95] flex items-center justify-center bg-ink"
        style={{ originY: 0 }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.8, ease: easeQuart, delay: 0.1 } }}
        exit={{ scaleY: 0 }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-sun" />
        <Symbol className="w-16 opacity-90" />
      </motion.div>
    </>
  )
}

export default function App() {
  const location = useLocation()
  const [ready, setReady] = useState(() => {
    try {
      return sessionStorage.getItem('ms-intro') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => initLenis(), [])

  useEffect(() => {
    if (!ready) lockScroll(true)
  }, [ready])

  const done = useCallback(() => {
    try {
      sessionStorage.setItem('ms-intro', '1')
    } catch {
      /* empty */
    }
    lockScroll(false)
    setReady(true)
    refreshScroll()
  }, [])

  useEffect(() => {
    const base = location.pathname.startsWith('/stock/') ? null : titles[location.pathname]
    if (base) document.title = base
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={{ ready }}>
        <a href="#conteudo" className="sr-only z-[120] bg-sun px-4 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Saltar para o conteúdo
        </a>
        <div className="grain">
          <Header />
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              scrollToTop()
              requestAnimationFrame(() => refreshScroll())
            }}
          >
            <Page key={location.pathname}>
              <main id="conteudo">
                <Suspense fallback={<div className="h-svh" />}>
                  <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/stock" element={<Stock />} />
                    <Route path="/stock/:id" element={<CarPage />} />
                    <Route path="/test-drive" element={<TestDrive />} />
                    <Route path="/contactos" element={<Contacts />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </main>
              <Footer cta={location.pathname !== '/test-drive'} />
            </Page>
          </AnimatePresence>
        </div>
        <Cursor />
        {!ready && <Loader onDone={done} />}
      </IntroContext.Provider>
    </MotionConfig>
  )
}
