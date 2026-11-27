import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

async function assertNoSeriousViolations(page: Page, label: string) {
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

async function analyze(page: Page, url: string, label: string) {
  await page.goto(url)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await assertNoSeriousViolations(page, label)
}

const routes = [
  ['portal home', 'http://127.0.0.1:4173/'],
  ['portal historia', 'http://127.0.0.1:4173/#/historia'],
  ['portal ecosistema', 'http://127.0.0.1:4173/#/ecosistema'],
  ['portal equipo', 'http://127.0.0.1:4173/#/equipo'],
  ['portal novedades', 'http://127.0.0.1:4173/#/novedades'],
  ['portal roadmap', 'http://127.0.0.1:4173/#/roadmap'],
  ['portal detalle de fase', 'http://127.0.0.1:4173/#/roadmap/F1'],
  ['portal legal', 'http://127.0.0.1:4173/#/legal'],
  ['portal 404', 'http://127.0.0.1:4173/#/ruta-inexistente'],
] as const

test.describe('accesibilidad axe', () => {
  for (const [label, url] of routes) {
    test(label, async ({ page }) => {
      await analyze(page, url, label)
    })
  }

  test('portal home en inglés', async ({ page }) => {
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('button', { name: 'English' }).click()
    await assertNoSeriousViolations(page, 'portal home en inglés')
  })

  test('portal menú móvil abierto', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('http://127.0.0.1:4173/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('button', { name: 'Abrir menú de navegación' }).click()
    await expect(page.locator('#portal-mobile-menu')).toBeVisible()
    await assertNoSeriousViolations(page, 'portal menú móvil')
  })

  test('PWA home', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4174/', 'PWA home')
  })

  test('PWA ajustes', async ({ page }) => {
    await analyze(page, 'http://127.0.0.1:4174/#/ajustes', 'PWA ajustes')
  })
})
