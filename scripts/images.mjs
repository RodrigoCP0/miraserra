import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'
const src = path.resolve('../editadas')
const out = path.resolve('public/img')
const map = {
  'IMG_8001_blur.jpg':'m4y-front','IMG_8002_blur.jpg':'m4y-rear','IMG_8004_limpo.jpg':'m4y-light','IMG_1100.JPG.jpeg':'m4y-interior',
  'IMG_8009_blur.jpg':'m4c-front','IMG_8010_blur.jpg':'m4c-rear','IMG_8012_limpo.jpg':'m4c-light',
  'IMG_8005_blur.jpg':'m4b-front','IMG_8006_blur.jpg':'m4b-rear','IMG_8008_limpo.jpg':'m4b-light',
  'IMG_1098_blur.jpg':'m4k-front','IMG_1099_blur.jpg':'m4k-rear','IMG_1101_limpo.jpg':'m4k-light',
  'IMG_1106_blur.jpg':'gcs-front','IMG_1107_blur.jpg':'gcs-rear','IMG_1109_limpo.jpg':'gcs-light','IMG_1108.JPG.jpeg':'gcs-interior',
  'IMG_1102_blur.jpg':'gti-front','IMG_1103_blur.jpg':'gti-rear','IMG_1105_limpo.jpg':'gti-light','IMG_1104.JPG.jpeg':'gti-interior',
  'IMG_1110_blur.jpg':'tcr-front','IMG_1111_blur.jpg':'tcr-rear','IMG_1112_limpo.jpg':'tcr-light','IMG_1113.JPG.jpeg':'tcr-interior',
  'IMG_7998_blur.jpg':'rs3-front','IMG_7996_blur.jpg':'rs3-rear','IMG_7999_limpo.jpg':'rs3-light',
}
const widths = [480, 800, 1280, 2048]
for (const [file, name] of Object.entries(map)) {
  const input = sharp(path.join(src, file)).rotate()
  for (const w of widths) {
    await input.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: w > 1500 ? 70 : 74, effort: 5 }).toFile(path.join(out, `${name}-${w}.webp`))
  }
}
await sharp(path.join(src,'IMG_8001_blur.jpg')).rotate().resize(1200,630,{fit:'cover'}).jpeg({quality:80}).toFile('public/og.jpg')
console.log(fs.readdirSync(out).length)
for (const w of [480, 800, 1280, 2048]) {
  await sharp(path.join(src, 'IMG_8001_blur.jpg')).rotate().resize({ width: w, withoutEnlargement: true }).sharpen({ sigma: 0.6 }).webp({ quality: 90, effort: 6 }).toFile(path.join(out, `m4y-hero-${w}.webp`))
}
