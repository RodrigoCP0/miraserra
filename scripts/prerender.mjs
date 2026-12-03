import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const { render, meta, routes } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)
const tpl = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function page(route, html) {
  const m = meta(route)
  return tpl
    .replace('<div id="root"></div>', `<div id="root" data-route="${route}">${html}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(m.description)}`)
}

for (const r of routes) {
  const html = render(`/miraserra${r === '/' ? '/' : r}`)
  const file = r === '/' ? path.join(dist, 'index.html') : path.join(dist, r.slice(1), 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page(r, html))
  console.log('prerendered', r)
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404', render('/miraserra/404')))
fs.writeFileSync(path.join(dist, '.nojekyll'), '')
console.log('prerendered 404')
