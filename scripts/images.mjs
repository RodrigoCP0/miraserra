import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const src = path.resolve('../editadas')
const out = path.resolve('public/photos')
fs.mkdirSync(out, { recursive: true })

const map = {
  'IMG_8001_blur.jpg': 'm4y-front', 'IMG_8002_blur.jpg': 'm4y-rear', 'IMG_8004_limpo.jpg': 'm4y-light', 'IMG_1100.JPG.jpeg': 'm4y-interior',
  'IMG_8009_blur.jpg': 'm4c-front', 'IMG_8010_blur.jpg': 'm4c-rear', 'IMG_8012_limpo.jpg': 'm4c-light',
  'IMG_8005_blur.jpg': 'm4b-front', 'IMG_8006_blur.jpg': 'm4b-rear', 'IMG_8008_limpo.jpg': 'm4b-light',
  'IMG_1098_blur.jpg': 'm4k-front', 'IMG_1099_blur.jpg': 'm4k-rear', 'IMG_1101_limpo.jpg': 'm4k-light',
  'IMG_1106_blur.jpg': 'gcs-front', 'IMG_1107_blur.jpg': 'gcs-rear', 'IMG_1109_limpo.jpg': 'gcs-light', 'IMG_1108.JPG.jpeg': 'gcs-interior',
  'IMG_1102_blur.jpg': 'gti-front', 'IMG_1103_blur.jpg': 'gti-rear', 'IMG_1105_limpo.jpg': 'gti-light', 'IMG_1104.JPG.jpeg': 'gti-interior',
  'IMG_1110_blur.jpg': 'tcr-front', 'IMG_1111_blur.jpg': 'tcr-rear', 'IMG_1112_limpo.jpg': 'tcr-light', 'IMG_1113.JPG.jpeg': 'tcr-interior',
  'IMG_7998_blur.jpg': 'rs3-front', 'IMG_7996_blur.jpg': 'rs3-rear', 'IMG_7999_limpo.jpg': 'rs3-light',
}
const widths = [480, 800, 1280, 2048]
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

async function grade(file) {
  const base = sharp(file).rotate()
  const meta = await base.metadata()
  const w = meta.width, h = meta.height
  const top = await sharp(file).rotate().extract({ left: 0, top: 0, width: w, height: Math.round(h * 0.35) }).stats()
  const [r, g, b] = top.channels.slice(0, 3).map((c) => c.mean)
  const avg = (r + g + b) / 3
  const k = (c) => clamp(1 + (avg / c - 1) * 0.4, 0.96, 1.04)
  const contrast = 1.04
  const off = -128 * (contrast - 1)
  return sharp(file)
    .rotate()
    .linear([k(r) * contrast, k(g) * contrast, k(b) * contrast], [off, off, off])
    .modulate({ saturation: 1.04 })
}

for (const [file, name] of Object.entries(map)) {
  const full = path.join(src, file)
  const graded = await (await grade(full)).toBuffer()
  for (const wd of widths) {
    const img = sharp(graded).resize({ width: wd, withoutEnlargement: true }).sharpen({ sigma: 0.5 })
    await img.clone().webp({ quality: 80, effort: 5 }).toFile(path.join(out, `${name}-${wd}.webp`))
    await img.clone().avif({ quality: 56, effort: 4 }).toFile(path.join(out, `${name}-${wd}.avif`))
  }
  process.stdout.write('.')
}
const og = await (await grade(path.join(src, 'IMG_8001_blur.jpg'))).toBuffer()
await sharp(og).resize(1200, 630, { fit: 'cover', position: 'centre' }).jpeg({ quality: 82 }).toFile('public/og.jpg')
console.log('\n', fs.readdirSync(out).length)
