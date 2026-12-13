import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'
const mark = (await readFile('components/Mark.tsx', 'utf8'))
  .match(/<svg[\s\S]*?<\/svg>/)[0]
  .replace(
    /<svg[^>]*>/,
    '<svg xmlns="http://www.w3.org/2000/svg" width="224" height="160" viewBox="0 0 56 40">',
  )
  .replace('currentColor', '#f7fbff')
  .replace('var(--blue)', '#70b1ff')
await writeFile(
  'public/pp.svg',
  mark
    .replace(
      'viewBox="0 0 56 40">',
      'viewBox="-6 -14 68 68"><rect x="-6" y="-14" width="68" height="68" rx="13" fill="#080d16"/>',
    )
    .replace('width="224"', 'width="160"'),
)
const canvas = createCanvas(1200, 630)
const ctx = canvas.getContext('2d')
const bg = ctx.createRadialGradient(1000, 305, 0, 1000, 305, 515)
bg.addColorStop(0, '#1b416f')
bg.addColorStop(1, '#080d16')
ctx.fillStyle = bg
ctx.fillRect(0, 0, 1200, 630)
ctx.drawImage(await loadImage('public/field.webp'), -90, 0, 1380, 630)
ctx.drawImage(await loadImage(Buffer.from(mark)), 84, 86, 84, 60)
ctx.font = 'bold 95px Arial, sans-serif'
ctx.letterSpacing = '-4px'
ctx.fillStyle = '#f6f9ff'
ctx.fillText('Priyen Parekh', 80, 320)
ctx.font = '42px Arial, sans-serif'
ctx.letterSpacing = '-1px'
ctx.fillStyle = '#70b1ff'
ctx.fillText('AI & Machine Learning Engineer', 84, 389)
ctx.fillStyle = '#c5d5ee'
ctx.font = '26px Arial, sans-serif'
ctx.letterSpacing = '0px'
ctx.fillText('Research. Engineer. Deploy.', 86, 535)
await sharp(canvas.toBuffer('image/png')).jpeg({ quality: 90 }).toFile('public/social.jpg')
