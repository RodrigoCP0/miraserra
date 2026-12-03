import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/montserrat/latin-800.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App'

const mount = () =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )

const cssWin = window as Window & { __css?: number }
if (cssWin.__css || !document.querySelector('link[rel="preload"][as="style"]')) mount()
else {
  let mounted = false
  const go = () => {
    if (mounted) return
    mounted = true
    mount()
  }
  window.addEventListener('css', go, { once: true })
  window.setTimeout(go, 4000)
}

const boot = document.getElementById('boot')
if (boot) {
  let gone = false
  const hide = () => {
    if (gone) return
    gone = true
    requestAnimationFrame(() => {
      boot.style.opacity = '0'
      window.setTimeout(() => boot.remove(), 500)
    })
  }
  const w = window as Window & { __css?: number }
  const cssReady = () => !!w.__css || !document.querySelector('link[rel="preload"][as="style"]')
  const bg = boot.querySelector<HTMLImageElement>('img.bg')
  let imgReady = !bg || bg.complete
  const check = () => imgReady && cssReady() && hide()
  if (!imgReady && bg) {
    const done = () => {
      imgReady = true
      check()
    }
    bg.addEventListener('load', done, { once: true })
    bg.addEventListener('error', done, { once: true })
  }
  window.addEventListener('css', check)
  window.setTimeout(() => {
    imgReady = true
    if (cssReady()) hide()
  }, 4000)
  window.setTimeout(hide, 6000)
  check()
}
