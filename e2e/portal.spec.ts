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

  test('cambia ES/EN y tema, y persiste tras recargar', async ({ page }) => {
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

    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('html')).toHaveClass(/dark/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: 'Technical knowledge that works with you.',
      }),
    ).toBeVisible()
  })

  test('navegación principal por todas las rutas', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Navegación principal' })

    await nav.getByRole('link', { name: 'Historia' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Historia de Factronics Hub' }),
    ).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toBeVisible()

    await nav.getByRole('link', { name: 'Ecosistema' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Un ecosistema técnico, módulo por módulo' }),
    ).toBeVisible()

    await nav.getByRole('link', { name: 'Equipo' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Equipo en incorporación' }),
    ).toBeVisible()
    await expect(page.getByText('Esta sección espera datos reales')).toBeVisible()

    await nav.getByRole('link', { name: 'Novedades' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Notas de versión' })).toBeVisible()
    await expect(page.getByRole('link', { name: /Abrir CHANGELOG/ }).first()).toBeVisible()

    await nav.getByRole('link', { name: 'Roadmap' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' }),
    ).toBeVisible()

    await nav.getByRole('link', { name: 'Legal' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Legal y privacidad' })).toBeVisible()
    await expect(page.getByText('Datos legales pendientes')).toBeVisible()
  })

  test('filtros de roadmap, detalle de fase y URL compartible', async ({ page }) => {
    await page.goto('/#/roadmap')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' }),
    ).toBeVisible()

    await page.getByRole('button', { name: /^Completada/ }).click()
    await expect(page.getByRole('button', { name: /^Completada/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(page).toHaveURL(/estado=completada/)
    const completedCards = await page.locator('article[id^="phase-"]').count()
    expect(completedCards).toBeGreaterThan(0)
    expect(completedCards).toBeLessThan(12)

    await page.getByRole('button', { name: /^Todos los estados/ }).click()
    await page.getByLabel('Fase').selectOption('F1')
    await expect(page).toHaveURL(/fase=F1/)
    await expect(page.locator('article[id^="phase-"]')).toHaveCount(1)
    await expect(page.getByText(/Mostrando 1 de 12 fases/)).toBeVisible()

    await page.getByRole('button', { name: 'Limpiar filtros' }).click()
    await expect(page.locator('article[id^="phase-"]')).toHaveCount(12)

    await page
      .locator('#phase-F1')
      .getByRole('link', { name: 'Ver detalle de F1', exact: true })
      .click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'F1 — Portal público e identidad' }),
    ).toBeVisible()
    await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toContainText('Roadmap')
    await expect(page.getByRole('link', { name: /Volver al roadmap/ })).toBeVisible()
  })

  test('releases enlazan con CHANGELOG y docs/releases', async ({ page }) => {
    await page.goto('/#/novedades')
    await expect(page.getByRole('heading', { level: 1, name: 'Notas de versión' })).toBeVisible()
    const changelog = page.getByRole('link', { name: /Abrir CHANGELOG/ }).first()
    await expect(changelog).toHaveAttribute('href', /CHANGELOG\.md$/)
    const notes = page.getByRole('link', { name: /Leer nota de versión/ }).first()
    await expect(notes).toHaveAttribute('href', /docs\/releases\/f1\.md$/)
    await expect(
      page.getByRole('heading', { level: 3, name: 'F1 — Portal público e identidad' }),
    ).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'F0 — Fundaciones' })).toBeVisible()
  })

  test('legal y 404', async ({ page }) => {
    await page.goto('/#/legal')
    await expect(page.getByRole('heading', { level: 1, name: 'Legal y privacidad' })).toBeVisible()
    await expect(page.getByText(/no son certificaciones oficiales de Videojet/i)).toBeVisible()
    await expect(page.getByText('Datos legales pendientes')).toBeVisible()

    await page.goto('/#/ruta-inexistente')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Esta página no existe' }),
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'Ir al roadmap' })).toBeVisible()

    await page.goto('/#/roadmap/F99')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Esta página no existe' }),
    ).toBeVisible()
  })

  test('skip link enfoca el contenido sin cambiar de ruta', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    const skipLink = page.getByRole('link', { name: 'Saltar al contenido' })
    await expect(skipLink).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
    await expect(page).not.toHaveURL(/#main/)
  })

  test('navegación móvil y D-pad', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')

    const menuButton = page.locator('button[aria-controls="portal-mobile-menu"]')
    await menuButton.click()
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByRole('button', { name: 'Cerrar menú de navegación' })).toBeVisible()

    const panel = page.locator('#portal-mobile-menu')
    await expect(panel).toBeVisible()
    const nav = panel.getByRole('navigation', { name: 'Navegación principal' })
    await nav.getByRole('link', { name: 'Inicio' }).focus()
    await page.keyboard.press('ArrowRight')
    await expect(nav.getByRole('link', { name: 'Historia' })).toBeFocused()

    await panel.getByRole('link', { name: 'Equipo' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'Equipo en incorporación' }),
    ).toBeVisible()
    await expect(panel).toBeHidden()
  })

  test('cambia a inglés en rutas interiores', async ({ page }) => {
    await page.goto('/#/ecosistema')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Un ecosistema técnico, módulo por módulo' }),
    ).toBeVisible()
    await page.getByRole('button', { name: 'English' }).click()
    await expect(
      page.getByRole('heading', { level: 1, name: 'A technical ecosystem, module by module' }),
    ).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  })
})
