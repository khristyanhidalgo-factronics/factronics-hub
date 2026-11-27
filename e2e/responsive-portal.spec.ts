import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const viewports = [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
  { width: 3840, height: 2160 },
]

const routes = [
  ['home', '/'],
  ['historia', '/#/historia'],
  ['ecosistema', '/#/ecosistema'],
  ['equipo', '/#/equipo'],
  ['novedades', '/#/novedades'],
  ['roadmap', '/#/roadmap'],
  ['fase-f1', '/#/roadmap/F1'],
  ['legal', '/#/legal'],
  ['404', '/#/ruta-inexistente'],
] as const

mkdirSync(resolve('docs/evidence/f1'), { recursive: true })

test.describe('portal responsive', () => {
  for (const viewport of viewports) {
    for (const [name, path] of routes) {
      test(`${name} ${viewport.width}x${viewport.height}`, async ({ page }) => {
        await page.setViewportSize(viewport)
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await page.goto(path)
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        )
        expect(overflow, `${name} sin overflow horizontal`).toBeLessThanOrEqual(1)

        if (name === 'home') {
          await page.screenshot({
            path: resolve('docs/evidence/f1', `portal-${viewport.width}x${viewport.height}.png`),
            fullPage: false,
          })
        }
      })
    }
  }

  test('home en inglés 360x800 sin overflow', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await page.getByRole('button', { name: 'English' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Technical knowledge that works with you.' }),
    ).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })

  test('legal en inglés 1366x768 sin overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/#/legal')
    await page.getByRole('button', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Legal and privacy' })).toBeVisible()
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)
  })
})
