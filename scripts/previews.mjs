import { execFileSync } from 'node:child_process'
import sharp from 'sharp'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
const temp = mkdtempSync(join(tmpdir(), 'portfolio-preview-'))
const base = join(temp, 'sheet')
const render = (file) =>
  execFileSync('python3', [
    '-c',
    `
import sys
import pypdfium2 as pdfium
doc = pdfium.PdfDocument(sys.argv[1])
page = doc[0]
page.render(scale=1800 / max(page.get_size())).to_pil().save(sys.argv[2])
`,
    file,
    base + '.png',
  ])
try {
  render('public/Priyen-Parekh-Resume.pdf')
  await sharp(base + '.png')
    .resize({ width: 1440 })
    .webp({ quality: 90 })
    .toFile('public/resume.webp')
  if (!process.argv.includes('--resume')) {
    for (const item of ['ai', 'databases', 'supervised-ml', 'aws', 'icecet']) {
      render('public/certificates/' + item + '.pdf')
      for (const width of [620, 1800]) {
        const suffix = width === 620 ? '-thumb' : ''
        await sharp(base + '.png')
          .resize({ width })
          .webp({ quality: 90 })
          .toFile('public/certificates/' + item + suffix + '.webp')
      }
    }
  }
} finally {
  rmSync(temp, { recursive: true, force: true })
}
