import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../content/projects'
import { profile } from '../content/profile'

const routes = [
  '/',
  '/about',
  '/experience',
  '/research',
  '/research/l3cv',
  '/research/facet',
  '/projects',
  ...projects.map((project) => '/projects/' + project.slug),
  '/skills',
  '/education',
  '/credentials',
  '/achievements',
  '/playground',
  '/resume',
  '/ask',
  '/contact',
]
const widths = [375, 390, 768, 1024, 1440, 1920]

for (const path of routes) {
  test('static route, layout and accessibility ' + path, async ({ page }) => {
    const runtimeErrors: string[] = []
    page.on('pageerror', (error) => runtimeErrors.push(error.message))
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    expect(await response!.text()).toMatch(/<h1[ >]/)
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page).toHaveTitle(/Priyen Parekh/)
    const canonical = profile.url + (path === '/' ? '/' : path + '/')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical)
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S+/)
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical)
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\//,
    )
    const invalidImages = await page.locator('img').evaluateAll(async (elements) => {
      const images = elements as HTMLImageElement[]
      await Promise.all(
        images.map((image) => {
          image.loading = 'eager'
          return image.decode().catch(() => undefined)
        }),
      )
      return images
        .filter((image) => !image.naturalWidth || !image.hasAttribute('alt'))
        .map((image) => image.src)
    })
    expect(invalidImages).toEqual([])

    for (const width of widths) {
      await page.setViewportSize({ width, height: width < 768 ? 844 : 1000 })
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
        return document.documentElement.scrollWidth - window.innerWidth
      })
      expect.soft(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(1)
      await expect(
        page.getByRole('banner').getByRole('link', { name: 'Resume', exact: true }),
      ).toBeInViewport()
    }

    // Include both contrast palettes and compact/expanded navigation in the audit.
    for (const [width, theme] of [
      [1440, 'dark'],
      [390, 'light'],
    ] as const) {
      await page.setViewportSize({ width, height: 900 })
      if (theme === 'light') {
        await page.getByRole('button', { name: 'Toggle light and dark themes' }).click()
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
      }
      const audit = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze()
      const violations = audit.violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => [node.target, node.failureSummary]),
      }))
      expect.soft(violations, `${path}, ${theme}, ${width}px`).toEqual([])
    }
    expect(runtimeErrors).toEqual([])
  })
}
