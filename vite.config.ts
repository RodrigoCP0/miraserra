import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/miraserra/' : '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'async-css',
      apply: 'build',
      enforce: 'post',
      transformIndexHtml(html: string, ctx?: { bundle?: Record<string, unknown> }) {
        const fonts = Object.keys(ctx?.bundle ?? {}).filter((f) => /montserrat-latin-800-normal-.*\.woff2$/.test(f))
        const links = fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/miraserra/${f}">`).join('')
        html = html.replace('</title>', `</title>${links}`)
        return html.replace(/<link rel="stylesheet" crossorigin href="([^"]+)">/g, `<link rel="preload" as="style" crossorigin href="$1" onload="this.onload=null;this.rel='stylesheet';window.__css=1;dispatchEvent(new Event('css'))"><noscript><link rel="stylesheet" href="$1"></noscript>`)
      },
    },
  ],
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/gsap')) return 'gsap'
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'react'
        },
      },
    },
  },
}))
