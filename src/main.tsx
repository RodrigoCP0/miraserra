import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/montserrat/latin-700.css'
import '@fontsource/montserrat/latin-800.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-600.css'
import './index.css'
import App from './App'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '')
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const root = document.getElementById('root')!
const path = location.pathname.slice(basename.length).replace(/\/+$/, '') || '/'
if (root.hasChildNodes() && root.dataset.route === path) hydrateRoot(root, app)
else {
  root.innerHTML = ''
  createRoot(root).render(app)
}
