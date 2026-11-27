import { expect, test } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

mkdirSync(resolve('docs/evidence/f1'), { recursive: true })

const routeShots = [
  ['portal-home-1366x768', '/'],
  ['portal-historia-1366x768', '/#/historia'],
  ['portal-ecosistema-1366x768', '/#/ecosistema'],
  ['portal-equipo-1366x768', '/#/equipo'],
  ['portal-novedades-1366x768', '/#/novedades'],
  ['portal-roadmap-1366x768', '/#/roadmap'],
  ['portal-fase-f1-1366x768', '/#/roadmap/F1'],
  ['portal-legal-1366x768', '/#/legal'],
  ['portal-404-1366x768', '/#/ruta-inexistente'],
] as const

test.describe('evidencia F1', () => {
  test('capturas de rutas a 1366x768', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 768 })
    await page.emulateMedia({ reducedMotion: 'reduce' })

    for (const [name, path] of routeShots) {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      await page.screenshot({
        path: resolve('docs/evidence/f1', `${name}.png`),
        fullPage: false,
      })
    }
  })

  test('captura de menú móvil y tema oscuro', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.getByRole('button', { name: 'Abrir menú de navegación' }).click()
    await page.screenshot({
      path: resolve('docs/evidence/f1', 'portal-menu-360x800.png'),
      fullPage: false,
    })

    await page.setViewportSize({ width: 1366, height: 768 })
    await page.goto('/')
    await page.getByRole('button', { name: 'Cambiar entre tema claro y oscuro' }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
    await page.screenshot({
      path: resolve('docs/evidence/f1', 'portal-home-dark-1366x768.png'),
      fullPage: false,
    })
  })
})
