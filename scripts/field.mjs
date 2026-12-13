// Render a sampled surface once at build time. No client canvas or WebGL loop.
import { createCanvas } from '@napi-rs/canvas'
import sharp from 'sharp'
const c = createCanvas(2880, 1320)
const g = c.getContext('2d')
g.scale(2, 2)
let seed = 73
function rand() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const bell = (x, s) => Math.exp((-x * x) / s / s)
function point(x, y, r, a, t = 0) {
  if (a < 0.01) return
  g.fillStyle = 'rgba(' + (75 + t * 108) + ',' + (151 + t * 65) + ',255,' + a + ')'
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  g.fill()
}
for (let i = 0; i < 1900; i++) {
  const x = rand() * 1440,
    y = rand() * 660
  point(
    x,
    y,
    0.22 + Math.pow(rand(), 5) * 1.15,
    rand() * 0.8 * Math.min(1, x / 900) * bell(y - 340, 266),
    rand(),
  )
}
for (let k = 0; k < 2; k++) {
  const count = k ? 42 : 76
  for (let j = 0; j < count; j++) {
    const v = j / count
    const row = []
    for (let i = 0; i < 409; i++) {
      const x = i * 3.72 - 24 + v * 13
      const y = k
        ? 430 + 88 * Math.sin(x / 140 + v * 1.5) + 126 * Math.cos(x / 190 + v * 1.8) + v * 112
        : 355 +
          101 * Math.sin(x / 126 + v * 1.28) +
          112 * Math.cos(x / 172 + v * 1.6) +
          v * 185 -
          111 * bell(x - 1420, 270) +
          100 * bell(x - 780, 180) +
          136 * bell(x - 360, 160)
      const intensity =
        (k ? 0.6 : 0.94) * (0.35 + bell(v - 0.2, 0.32) * 0.72) * Math.min(1, (x - 220) / 670)
      row.push([x, y])
      point(
        x,
        y,
        (k ? 0.64 : 0.84) * (0.75 + rand() * 0.59),
        intensity * (0.36 + rand() * 0.68),
        0.32 * rand(),
      )
      if (rand() < 0.043) point(x, y + (rand() - 0.5) * 190, rand() * 0.93, intensity * 0.76)
    }
    if (j % 7 === 0) {
      g.beginPath()
      row.forEach(([x, y]) => g.lineTo(x, y))
      g.strokeStyle = 'rgba(83,157,255,' + (k ? 0.08 : 0.16) + ')'
      g.lineWidth = 0.55
      g.stroke()
    }
  }
}
for (let i = 0; i < 37; i++) {
  const x = 510 + rand() * 970,
    y = 35 + rand() * 553,
    r = 1 + rand() * 1.4
  const grad = g.createRadialGradient(x, y, 0, x, y, r * 4)
  grad.addColorStop(0, 'rgba(68,157,255,.29)')
  grad.addColorStop(1, 'rgba(43,120,255,0)')
  g.fillStyle = grad
  g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8)
  point(x, y, r * 0.76, 0.97, 0.87)
}
await sharp(c.toBuffer('image/png'))
  .resize(2000)
  .webp({ quality: 52, alphaQuality: 36, effort: 5 })
  .toFile('public/field.webp')
