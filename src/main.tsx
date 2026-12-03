import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/montserrat/latin-800.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

const boot = document.getElementById('boot')
if (boot) {
  requestAnimationFrame(() => {
    boot.style.opacity = '0'
    window.setTimeout(() => boot.remove(), 500)
  })
}
