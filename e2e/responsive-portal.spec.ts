import { expect, test } from '@playwright/test'
import { resolve } from 'node:path'

const viewports = [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
  { width: 3840, height: 2160 },
]

for (const viewport of viewports) {
  test(`portal responsive ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(overflow).toBeLessThanOrEqual(1)

    await page.screenshot({
      path: resolve('docs/evidence/f0', `portal-${viewport.width}x${viewport.height}.png`),
      fullPage: false,
    })
  })
}
