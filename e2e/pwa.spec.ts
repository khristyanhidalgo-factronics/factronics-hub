import { expect, test } from '@playwright/test'

test.describe('PWA Factronics Hub Técnico', () => {
  test('shell, manifest y service worker activo', async ({ page }) => {
    await page.goto('/')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Tu taller, sin fricción.' }),
    ).toBeVisible()
    await expect(page.getByRole('button', { name: /Activar licencia/ })).toBeDisabled()

    const manifestHref = await page.locator('link[rel="manifest"]').getAttribute('href')
    expect(manifestHref).toBeTruthy()

    const manifest = await page.evaluate(async () => {
      const href = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')?.href
      if (!href) throw new Error('Sin manifest')
      const response = await fetch(href)
      return response.json() as Promise<{
        name: string
        display: string
        icons: Array<{ sizes: string; src: string }>
      }>
    })
    expect(manifest.name).toContain('Factronics Hub')
    expect(manifest.display).toBe('standalone')
    expect(manifest.icons.some((icon) => icon.sizes === '192x192')).toBe(true)
    expect(manifest.icons.some((icon) => icon.sizes === '512x512')).toBe(true)

    const serviceWorkerActive = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return false
      const registration = await navigator.serviceWorker.ready
      return Boolean(registration.active)
    })
    expect(serviceWorkerActive).toBe(true)
  })

  test('shell disponible sin conexión', async ({ page, context }) => {
    await page.goto('/')
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready
    })
    await page.reload()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    await context.setOffline(true)
    await page.reload()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Tu taller, sin fricción.' }),
    ).toBeVisible()
    await expect(page.getByText('Sin conexión').first()).toBeVisible()
    await context.setOffline(false)
  })

  test('navegación a módulos y pantalla offline', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Consumo', exact: true }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Factronics VJ Consumo' }),
    ).toBeVisible()
    await expect(page.getByText(/se construye en F3/)).toBeVisible()

    await page.goto('/#/offline')
    await expect(page.getByRole('heading', { level: 1, name: 'Sin conexión' })).toBeVisible()
  })

  test('nombre del dispositivo persiste con Dexie', async ({ page }) => {
    await page.goto('/#/ajustes')
    const input = page.getByLabel('Nombre')
    await input.fill('Taller Maracaibo')
    await page.getByRole('button', { name: /Guardar nombre/ }).click()
    await expect(page.getByText('Preferencia guardada.')).toBeVisible()

    await page.reload()
    await expect(page.getByLabel('Nombre')).toHaveValue('Taller Maracaibo')
  })

  test('idioma y tema persisten en ajustes', async ({ page }) => {
    await page.goto('/#/ajustes')
    await page.getByRole('button', { name: 'English' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Settings' })).toBeVisible()
    await page.getByRole('button', { name: 'Switch between light and dark theme' }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)

    await page.reload()
    await expect(page.getByRole('heading', { level: 1, name: 'Settings' })).toBeVisible()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })
})
