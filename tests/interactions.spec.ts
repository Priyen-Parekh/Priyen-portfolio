import { test, expect, type Page, type Locator } from '@playwright/test'
import { projects, topics } from '../content/projects'
import { profile } from '../content/profile'
import { studies } from '../content/research'

async function download(page: Page, link: Locator) {
  const [file] = await Promise.all([page.waitForEvent('download'), link.click()])
  const stream = await file.createReadStream()
  const chunks: Buffer[] = []
  for await (const chunk of stream) chunks.push(chunk)
  expect(await file.failure()).toBeNull()
  return { name: file.suggestedFilename(), bytes: Buffer.concat(chunks) }
}

test('skip link, persistent theme and desktop navigation', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#main$/)
  await page.getByRole('button', { name: 'Toggle light and dark themes' }).press('Enter')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('link', { name: 'Explore My Work' }).click()
  await expect(page).toHaveURL(/#work$/)
  await page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Research' })
    .click()
  await expect(page).toHaveURL(/\/research\/?$/)
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Toggle light and dark themes' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('small-screen menu opens by keyboard, escapes and follows links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const open = page.getByRole('button', { name: 'Open menu' })
  const nav = page.getByRole('navigation', { name: 'Main' })
  await open.press('Enter')
  await expect(nav).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(nav.getByRole('link', { name: 'Home' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(nav).toBeHidden()
  await expect(open).toBeFocused()
  await open.click()
  await nav.getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/\/projects\/?$/)
  await expect(nav).toBeHidden()
})

test('résumé download and original PDF assets contain PDF bytes', async ({ page, request }) => {
  await page.goto('/')
  const file = await download(page, page.getByRole('link', { name: 'Download Resume' }))
  expect(file.name).toMatch(/\.pdf$/i)
  expect(file.bytes.subarray(0, 5).toString()).toBe('%PDF-')
  for (const path of [
    profile.resume,
    ...['ai', 'databases', 'aws', 'supervised-ml', 'icecet'].map(
      (slug) => '/certificates/' + slug + '.pdf',
    ),
  ]) {
    const response = await request.get(path)
    expect(response.status(), path).toBe(200)
    const bytes = await response.body()
    expect(bytes.subarray(0, 5).toString(), path).toBe('%PDF-')
    expect(bytes.length, path).toBeGreaterThan(1000)
  }
  await page.getByRole('banner').getByRole('link', { name: 'Resume', exact: true }).click()
  await expect(page).toHaveURL(/\/resume\/?$/)
})

test('copy email writes the published address', async ({ context, page }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.getByRole('button', { name: 'Copy email' }).click()
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(profile.email)
})

for (const width of [390, 1440]) {
  test(
    'each project filter selects exactly the right case studies at ' + width + 'px',
    async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/projects/')
      const cards = page.locator('.pj-item')
      await expect(cards).toHaveCount(projects.length)
      for (const topic of topics) {
        if (width === 390) {
          await page.getByRole('combobox', { name: 'Filter projects by topic' }).selectOption(topic)
        } else {
          await page.getByRole('button', { name: topic, exact: true }).click()
        }
        const expected = projects.filter((project) => project.topics.includes(topic))
        expect(expected.length).toBeGreaterThan(0)
        await expect(cards.locator('h2')).toHaveText(expected.map((project) => project.title))
      }
    },
  )
}

test('case study charts and Reno lab link', async ({ page }) => {
  await page.goto('/projects/brain-tumor-classification/')
  await page.getByRole('button', { name: 'Glioma recall' }).click()
  await expect(page.locator('.pj-bar strong')).toHaveText(['52.50%', '62.50%', '82.50%'])
  await page.goto('/projects/hydro-heard/')
  await expect(page.locator('.pj-output')).toHaveText('148,800 gallons')
  await page.getByRole('slider', { name: /Rainfall/ }).press('Home')
  await expect(page.locator('.pj-output')).toHaveText('0 gallons')
  await page.goto('/projects/mars-terrain-segmentation/')
  const offset = page.getByRole('slider', { name: /Mask offset/ })
  await offset.press('Home')
  for (let i = 0; i < 4; i++) await offset.press('ArrowRight')
  await expect(page.locator('.pj-output')).toHaveText('IoU 1.000')
  await page.goto('/projects/reno/')
  await page.getByRole('link', { name: 'Try the agent workflow' }).click()
  await expect(page).toHaveURL(/\/playground\/?#agent$/)
  await expect(page.locator('#agent')).toBeInViewport()
})

for (const study of Object.values(studies)) {
  test(study.name + ' steps, citation preview and BibTeX file', async ({ page }) => {
    await page.goto('/research/' + study.slug + '/')
    const architecture = page.locator('#architecture')
    const nodes = architecture.locator('button[aria-controls="step-details"]')
    await expect(nodes).toHaveCount(study.workflow.length)
    for (const [index, step] of study.workflow.entries()) {
      await nodes.nth(index).press('Enter')
      await expect(nodes.nth(index)).toHaveAttribute('aria-pressed', 'true')
      await expect(page.locator('#step-details h3')).toHaveText(step.title)
    }
    await architecture.getByRole('button', { name: 'Next step' }).click()
    await expect(nodes.first()).toHaveAttribute('aria-pressed', 'true')
    await architecture.getByRole('button', { name: 'Previous step' }).click()
    await expect(nodes.last()).toHaveAttribute('aria-pressed', 'true')
    await page.getByText('View BibTeX', { exact: true }).press('Enter')
    await expect(page.locator('#citation pre')).toBeVisible()
    const file = await download(page, page.getByRole('link', { name: 'Download BibTeX' }))
    expect(file.name).toBe(study.slug + '.bib')
    expect(file.bytes.toString()).toBe(study.bibtex)
    if (study.slug === 'facet') {
      await page.getByRole('button', { name: 'Pearson r' }).click()
      const chart = page.getByRole('table', { name: /Pearson r/ })
      await expect(chart.getByRole('row')).toHaveCount(5)
      await expect(chart.getByRole('row').filter({ hasText: 'Openness' })).toContainText('0.596')
    }
  })
}

test('neuron output, threshold boundaries and vector similarity', async ({ page }) => {
  await page.goto('/playground/')
  await page.getByRole('button', { name: 'ReLU' }).click()
  await page.getByRole('slider', { name: 'Weight 1' }).press('Home')
  await expect(page.locator('#neuron .lab-readout b')).toHaveText(['-2.45', '0.000'])
  await page.getByRole('button', { name: 'Reset neuron' }).click()
  await expect(page.locator('#neuron .lab-readout b')).toHaveText(['0.91', '0.713'])
  const threshold = page.getByRole('slider', { name: 'Decision threshold' })
  await threshold.press('End')
  await expect(page.locator('#evaluation .lab-readout b')).toHaveText(['Undefined', '0.0%', '0.0%'])
  await threshold.press('Home')
  await expect(page.locator('#evaluation .lab-readout b')).toHaveText(['50.0%', '100.0%', '66.7%'])
  await page.getByRole('combobox', { name: 'Phrase B' }).selectOption('0')
  await expect(page.locator('#similarity .lab-readout b')).toHaveText(['0.0°', '1.000'])
})

test('agent changes the result with the statistic and resets', async ({ page }) => {
  await page.goto('/playground/#agent')
  const agent = page.locator('#agent')
  await agent.getByRole('button', { name: 'Report', exact: true }).click()
  await expect(agent.locator('.lab-step')).toContainText('Search has the highest mean')
  await agent.getByRole('button', { name: 'Median' }).click()
  await expect(agent.locator('.lab-step')).toContainText('Upload has the highest median')
  await agent.getByRole('button', { name: 'Start over' }).click()
  await expect(agent.getByRole('button', { name: 'Input', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  )
  await agent.getByRole('button', { name: 'Next step' }).click()
  await expect(agent.getByRole('button', { name: 'Plan', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  )
})

test('original certificates support navigation, zoom, download and Escape', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/credentials/')
  const preview = page.getByRole('button', {
    name: 'Preview Information Technology Specialist — Databases',
  })
  await preview.press('Enter')
  const viewer = page.getByRole('dialog')
  await expect(viewer).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(viewer.getByRole('heading')).toContainText('Artificial Intelligence')
  await viewer.getByRole('button', { name: 'Zoom in' }).click()
  await expect(viewer.getByText('150%')).toBeVisible()
  const pdf = await download(page, viewer.getByRole('link', { name: 'Download PDF' }))
  expect(pdf.name).toBe('ai.pdf')
  await page.keyboard.press('Escape')
  await expect(preview).toBeFocused()
})
test('professional timeline, evidence links and search', async ({ page }) => {
  await page.goto('/experience/')
  const row = page.locator('#shreeji')
  await row.locator('summary').press('Enter')
  await expect(row.locator('ul')).toBeHidden()
  await row.locator('summary').press('Enter')
  await expect(row.locator('ul')).toBeVisible()
  await page.goto('/skills/')
  await page.getByRole('button', { name: 'SQL', exact: true }).click()
  await expect(page.locator('#applied a')).toContainText('Shreeji')
  await page.goto('/ask/')
  const field = page.getByRole('searchbox')
  await field.fill('PyTorch')
  await expect(page.locator('.faq article').first()).toContainText('PyTorch')
  await field.fill('noexamplesxyz')
  await expect(page.locator('.faq article')).toHaveCount(0)
})
