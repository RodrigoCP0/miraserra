import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/miraserra/' : '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'font-preload',
      apply: 'build',
      enforce: 'post',
      transformIndexHtml(html: string, ctx?: { bundle?: Record<string, unknown> }) {
        const fonts = Object.keys(ctx?.bundle ?? {}).filter((f) => /(montserrat-latin-800|inter-latin-400)-normal-.*\.woff2$/.test(f))
        const links = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/miraserra/${f}">`).join('')
        return html.replace('</title>', `</title>${links}`)
      },
    },
  ],
  build: { target: 'es2022' },
}))
