import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

async function analyze(page: Page, url: string, label: string) {
  await page.goto(url)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze()

  const serious = results.violations.filter(
    (violation) => violation.impact === 'critical' || violation.impact === 'serious',
  )

  if (serious.length > 0) {
    console.error(
      `${label}: ${serious.length} violaciones serias/críticas\n${JSON.stringify(
        serious.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.map((node) => node.target),
        })),
        null,
        2,
      )}`,
    )
  }

  expect(serious, `${label} sin violaciones serias/críticas`).toEqual([])
}

test.describe('accesibilidad axe', () => {
  test('portal home', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4173/', 'portal home')
  })

  test('portal roadmap', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4173/#/roadmap', 'portal roadmap')
  })

  test('PWA home', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4174/', 'pwa home')
  })

  test('PWA ajustes', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4174/#/ajustes', 'pwa ajustes')
  })
})
