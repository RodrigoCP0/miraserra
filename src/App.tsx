import { useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import Home from './pages/Home'
import CarPage from './pages/CarPage'
import TestDrive from './pages/TestDrive'
import NotFound from './pages/NotFound'
import { meta } from './lib/seo'
import { useReveal } from './lib/reveal'

export default function App() {
  const location = useLocation()
  const first = useRef(true)

  useEffect(() => {
    const m = meta(location.pathname)
    document.title = m.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', m.description)
    if (first.current && !location.hash) {
      first.current = false
      return
    }
    first.current = false
    if (location.hash) {
      const id = location.hash.slice(1)
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
    } else {
      window.scrollTo(0, 0)
      document.getElementById('conteudo')?.focus({ preventScroll: true })
    }
  }, [location.pathname, location.hash])

  useReveal(location.pathname)

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:bg-sun focus:px-2 focus:py-1 focus:text-ink">
        Saltar para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1} className="focus:outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/stock" element={<Navigate to={{ pathname: '/', hash: '#stock' }} replace />} />
          <Route path="/contactos" element={<Navigate to={{ pathname: '/', hash: '#contactos' }} replace />} />
          <Route path="/stock/:id" element={<CarPage />} />
          <Route path="/test-drive" element={<TestDrive />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
