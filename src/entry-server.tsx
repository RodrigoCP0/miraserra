import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'

export { meta, routes } from './lib/seo'

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename="/miraserra">
        <App />
      </StaticRouter>
    </StrictMode>,
  )
}
