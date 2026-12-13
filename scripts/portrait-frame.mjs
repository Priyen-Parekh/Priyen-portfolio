// Measure the neutral background of the supplied portrait and emit CSS only.
// The browser renders the original unmodified JPEG, with its native aspect ratio.
// This outline is calibrated to final.jpeg. Remove it for a new portrait.
import sharp from 'sharp'
import { writeFileSync } from 'node:fs'
const {
  data,
  info: { width, height },
} = await sharp('public/priyen-parekh.jpeg').raw().toBuffer({ resolveWithObject: true })
if (width !== 1312 || height !== 1199)
  throw Error('The frame must match the original 1312 by 1199 portrait.')
function edge(row, side) {
  const step = side === 0 ? 1 : -1
  function foreground(x) {
    const i = 3 * (row * width + x)
    const r = data[i],
      g = data[i + 1]
    return g < 130 || r - g > 22
  }
  let x = side === 0 ? 0 : width - 1
  while (
    x > 0 - 1 &&
    x < width &&
    !(foreground(x) && foreground(x + step) && foreground(x + 2 * step))
  )
    x += step
  return side === 0 ? x : x + 1
}
const outline = []
function add(x, y) {
  outline.push(((x / width) * 100).toFixed(3) + '% ' + ((y / height) * 100).toFixed(3) + '%')
}
function trace(start, end, side) {
  const direction = start < end ? 1 : -1
  for (let y = start; y * direction <= end * direction; y += direction * (y < 565 ? 3 : 6)) {
    let x = 0
    for (let d = -2; d <= 2; d++) x += (edge(y + d, side) * (3 - Math.abs(d))) / 9
    // Keep a fraction of a pixel of clearance along the face and neck.
    const margin = y >= 345 && y <= 594 ? 0.6 : -1.35
    add(x + (side === 0 ? -margin : margin), y)
  }
}
add(84, 1199)
trace(1189, 618, 0)
add(527, 604)
add(539, 595)
add(539, 590)
trace(586, 502, 0)
// Separate earlobes from the jaw. A single horizontal span would bridge the gap.
for (const [x, y] of [
  [509, 493],
  [503, 497],
  [496, 498],
  [490, 497],
  [485, 494],
])
  add(x, y)
trace(489, 363, 0)
add(463, 360)
add(468, 358)
add(475, 358)
add(482, 361)
trace(354, 110, 0)
add(640, 107)
add(662, 105)
add(681, 105)
add(701, 107)
trace(110, 344, 1)
add(837, 351)
add(844, 348)
add(849, 349)
add(853, 352)
trace(355, 490, 1)
add(835, 494)
add(830, 496)
add(825, 496)
add(819, 493)
trace(501, 591, 1)
add(789, 598)
add(789, 611)
add(795, 618)
trace(623, 1194, 1)
add(1216, 1199)
writeFileSync(
  'app/portrait.css',
  '/* Measured against the original JPEG. Regenerate with npm run frame. */\n.portrait img {\n  clip-path: polygon(\n    ' +
    outline.join(',\n    ') +
    '\n  );\n}\n',
)
