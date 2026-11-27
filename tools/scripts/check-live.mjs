import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'

const evidenceDir = 'docs/evidence/f1'
mkdirSync(evidenceDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } })
const results = []
let consoleErrors = []

page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text())
})

const onlineBase = 'https://khristyanhidalgo-factronics.github.io/factronics-hub/'
const routes = [
  ['portal-home', onlineBase],
  ['portal-historia', `${onlineBase}#/historia`],
  ['portal-ecosistema', `${onlineBase}#/ecosistema`],
  ['portal-equipo', `${onlineBase}#/equipo`],
  ['portal-novedades', `${onlineBase}#/novedades`],
  ['portal-roadmap', `${onlineBase}#/roadmap`],
  ['portal-fase-f1', `${onlineBase}#/roadmap/F1`],
  ['portal-legal', `${onlineBase}#/legal`],
  ['pwa', `${onlineBase}tecnico/`],
]

for (const [name, url] of routes) {
  consoleErrors = []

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

  if (name === 'portal-home' || name === 'pwa') {
    await page.screenshot({
      path: `${evidenceDir}/live-${name === 'portal-home' ? 'portal' : 'pwa'}.png`,
      fullPage: false,
    })
  }

  results.push({ name, url, heading, serviceWorker, consoleErrors })
}

console.log(JSON.stringify(results, null, 2))
await browser.close()
