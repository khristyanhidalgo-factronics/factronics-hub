import { expect, test } from '@playwright/test'

test.describe('portal Factronics Hub', () => {
  test('portada, CTA de plataforma y APK deshabilitado', async ({ page }) => {
    await page.goto('/')
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Conocimiento técnico que trabaja contigo.',
      }),
    ).toBeVisible()
    await expect(page.getByRole('button', { name: /Descargar APK/ })).toBeDisabled()
    await expect(page.getByText('Próximamente')).toBeVisible()

    const platformLink = page.getByRole('link', { name: /Ejecutar plataforma web/ }).first()
    await expect(platformLink).toHaveAttribute('href', /tecnico\//)
    await expect(platformLink).toHaveAttribute('target', '_blank')
    await expect(page.getByTestId('progress-summary')).toBeVisible()
  })

  test('cambia ES/EN y tema', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await page.getByRole('button', { name: 'English' }).click()
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Technical knowledge that works with you.',
      }),
    ).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')

    await page.getByRole('button', { name: 'Switch between light and dark theme' }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('roadmap con doce fases y progreso derivado', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Ver roadmap completo' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' }),
    ).toBeVisible()
    await expect(page.locator('article[id^="phase-"]')).toHaveCount(12)
    await expect(page.getByRole('progressbar', { name: 'Avance global' })).toBeVisible()
    await expect(page.getByText('F0').first()).toBeVisible()
  })

  test('legal y 404', async ({ page }) => {
    await page.goto('/#/legal')
    await expect(page.getByRole('heading', { level: 1, name: 'Legal y privacidad' })).toBeVisible()
    await expect(page.getByText(/no son certificaciones oficiales de Videojet/i)).toBeVisible()

    await page.goto('/#/ruta-inexistente')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Esta página no existe' }),
    ).toBeVisible()
  })

  test('skip link y foco por teclado', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused()
  })
})
