import { chromium } from '@playwright/test'

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const results = []

for (const [name, url] of [
  ['portal', 'https://khristyanhidalgo-factronics.github.io/factronics-hub/'],
  ['pwa', 'https://khristyanhidalgo-factronics.github.io/factronics-hub/tecnico/'],
]) {
  const consoleErrors = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })

  await page.goto(url, { waitUntil: 'networkidle' })
  await page.locator('h1').first().waitFor()
  const heading = (await page.locator('h1').first().textContent())?.trim()
  const serviceWorker =
    name === 'pwa'
      ? await page.evaluate(async () => {
          const registration = await navigator.serviceWorker.ready
          return { active: Boolean(registration.active), scope: registration.scope }
        })
      : null

  await page.screenshot({ path: `docs/evidence/f0/live-${name}.png`, fullPage: false })
  results.push({ name, url, heading, serviceWorker, consoleErrors })
}

console.log(JSON.stringify(results, null, 2))
await browser.close()
