# Verificación F1 — Factronics Hub

**Fecha:** 2026-11-26
**Fase:** F1 — Portal público e identidad
**Entorno:** Windows, Node 24.22.3, npm 11.19.1, Chromium de Playwright para Lighthouse.
**Portal:** https://khristyanhidalgo-factronics.github.io/factronics-hub/
**PWA:** https://khristyanhidalgo-factronics.github.io/factronics-hub/tecnico/

> La fuente de verdad del avance es `ROADMAP.json`; los porcentajes no se editan a mano.

## Resultado local

`npm run verify` terminó en verde:

- Formato: OK.
- ESLint: OK (0 warnings).
- Typecheck: 6 workspaces + herramientas.
- Unitarias: **60 pruebas**.
  - Portal 18, PWA 6, content 13, domain 14, i18n 6, UI 3.
- i18n: **406 claves** con paridad ES/EN.
- Esquemas: 12 fases, 61 subfases, contrato Android.
- RLS estático: 8 tablas, 18 políticas, 3 migraciones.
- Roadmap: 13 archivos generados al día.
- Secretos: 0 hallazgos (215 archivos de texto, 233 trackeados).
- Build portal y PWA: OK.
  - Portal con lazy loading por ruta: shell compartido ~156 kB gzip.
  - PWA sin cambios funcionales de F1.
- E2E: **81/81** pruebas Playwright.

## Rutas verificadas

- `/` — home narrativo, CTA de PWA y APK deshabilitado con “Próximamente”.
- `/historia` — hechos verificables y pendientes.
- `/ecosistema` — seis módulos con estado y entregables desde el roadmap.
- `/equipo` — estado vacío honesto.
- `/novedades` — releases y enlaces a CHANGELOG/docs/releases.
- `/roadmap` — filtros por estado/fase y progreso calculado.
- `/roadmap/F1` — detalle de fase.
- `/roadmap/F99` — 404 para fase inexistente.
- `/legal` — borrador legal con datos `PENDIENTE`.
- `*` — 404 con recuperación.

## Navegación, tema e i18n

- Navegación de escritorio y menú móvil con `aria-expanded`, `aria-controls`,
  foco inicial, cierre con Escape y retorno de foco.
- Navegación por flechas (D-pad) entre enlaces de la navegación principal.
- Skip link enfoca `#main` sin cambiar la ruta de `HashRouter`.
- Tema claro/oscuro persistente; se corrigió la lectura del JSON de Zustand y el
  script de arranque.
- ES/EN con paridad de claves y fechas localizadas.
- El corpus del roadmap se mantiene en español como fuente canónica y la página lo
  advierte.

## Accesibilidad

- axe con etiquetas WCAG 2.0/2.1/2.2 AA en **13 superficies**:
  - 9 rutas del portal (home, historia, ecosistema, equipo, novedades, roadmap,
    detalle F1, legal y 404).
  - Home del portal en inglés.
  - Menú móvil abierto.
  - Home y ajustes de la PWA.
- Resultado: **0 violaciones serias/críticas**.
- Foco visible, jerarquía de encabezados, contraste, `prefers-reduced-motion`,
  objetivos táctiles y navegación por teclado.

## Responsive

Se probaron las 9 rutas en los cinco viewports, sin overflow horizontal:

- 360x800
- 768x1024
- 1366x768
- 1920x1080
- 3840x2160

Además, home en inglés a 360x800 y legal en inglés a 1366x768.

Capturas principales:

- `portal-360x800.png`
- `portal-768x1024.png`
- `portal-1366x768.png`
- `portal-1920x1080.png`
- `portal-3840x2160.png`
- `portal-historia-1366x768.png`
- `portal-ecosistema-1366x768.png`
- `portal-equipo-1366x768.png`
- `portal-novedades-1366x768.png`
- `portal-roadmap-1366x768.png`
- `portal-fase-f1-1366x768.png`
- `portal-legal-1366x768.png`
- `portal-404-1366x768.png`
- `portal-menu-360x800.png`
- `portal-home-dark-1366x768.png`

## Lighthouse

| Superficie | Performance | Accesibilidad | Best practices | SEO |
| ---------- | ----------: | ------------: | -------------: | --: |
| Portal     |          99 |           100 |            100 | 100 |
| PWA        |          98 |           100 |            100 | 100 |

Lighthouse 12 ya no emite categoría PWA; la instalabilidad se verificó con manifest,
service worker activo y recarga offline en Playwright.

Comando reproducible en Windows:

```powershell
$env:CHROME_PATH='C:\Users\Sr_Hidalgo\AppData\Local\ms-playwright\chromium-1255\chrome-win64\chrome.exe'
npm run audit:lighthouse
```

Reportes en `docs/evidence/f1/lighthouse/portal/` y
`docs/evidence/f1/lighthouse/pwa/`.

## Contenido y legal

- Revisión de fuentes en `docs/evidence/f1/content-review.md`.
- Equipo en incorporación: sin nombres, roles ni fotos.
- Historia: sin fechas fundacionales ni anécdotas inventadas.
- Legal: razón social, RIF, domicilio, registro y jurisdicción `PENDIENTE`.
- Certificados de Factronics Academy, no de Videojet.
- Mención de distribuidor oficial sin logos ni material de Videojet.
- Sin manuales, imágenes de manuales, videos, STEP ni datos técnicos propietarios.
- Sin secretos, PAT, keystore, APK ni migraciones aplicadas.

## Evidencia

- `verify.log`: salida completa de `npm run verify`.
- `e2e.log`: Playwright.
- `lighthouse.log`: auditoría Lighthouse.
- `content-review.md`: fuentes, decisiones y pendientes.
- `portal-*.png`: capturas por ruta, viewport, menú y tema oscuro.
- `lighthouse/portal/`, `lighthouse/pwa/`: reportes HTML/JSON.

## CI y despliegue

- Run: https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45932677450
- Calidad web, schemas y E2E: 2m31s, en verde; E2E 81/81 y Lighthouse.
- Android debug y JUnit: 50s, en verde; APK como artefacto.
- GitHub Pages: 40s, desplegado.
- Portal en vivo: HTTP correcto, JS ejecutado, sin errores de consola.
- PWA en vivo: HTTP correcto, service worker activo con scope
  `/factronics-hub/tecnico/`, sin errores de consola.
- Nueve rutas del portal verificadas en vivo con encabezado presente:
  home, historia, ecosistema, equipo, novedades, roadmap, detalle F1, legal y PWA.
- Capturas en vivo: `live-portal.png`, `live-pwa.png`; log: `live-check.log`.
- El tag `f1` se crea solo después de CI en verde.

## Bloqueos y pendientes

1. La publishable key real de Supabase no está configurada → modo demo.
2. Supabase CLI no autenticado → migraciones no aplicadas.
3. Licencia legal del código pendiente.
4. Sin logos, fotos del equipo ni fotos reales del 1880C.
5. Datos legales del titular y revisión legal profesional pendientes.
6. Autorización escrita de marca Videojet pendiente.
7. La traducción del corpus completo del roadmap queda para una fase posterior.
