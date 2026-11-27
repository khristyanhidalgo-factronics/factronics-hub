# Verificación F0 — Factronics Hub

**Fecha:** 2026-11-26
**Fase:** F0 — Fundaciones y gobierno
**Entorno:** Windows, Node 24.22.3, npm 11.19.1, JDK 17 Temurin, Android SDK 35.
**Teléfono:** Xiaomi 22101316G, Android 14 (SDK 34), conectado por ADB.
**CI:** run `45924627937` en verde (calidad, Lighthouse, Android y Pages).
**Pages:** https://khristyanhidalgo-factronics.github.io/factronics-hub/

> La fuente de verdad del avance es `ROADMAP.json`; los porcentajes no se editan a mano.

## Resultado local

`npm run verify` terminó en verde:

- Formato: OK.
- ESLint: OK (0 warnings).
- Typecheck: 6 workspaces + herramientas.
- Unitarias: **46 pruebas**.
  - Portal 4, PWA 6, content 13, domain 14, i18n 6, UI 3.
- i18n: 177 claves con paridad ES/EN.
- Esquemas: 12 fases, 61 subfases, contrato Android.
- RLS estático: 8 tablas, 18 políticas, 3 migraciones.
- Roadmap: 13 archivos generados al día.
- Secretos: 0 hallazgos.
- Build portal y PWA: OK.
- E2E: **24/24** pruebas Playwright.

## CI remoto y Pages

- Run: https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/runs/45924627937
- Calidad web, schemas y E2E: 2m12s, en verde.
- Android debug y JUnit: 2m54s, en verde; APK como artefacto.
- GitHub Pages: 39s, desplegado.
- Portal en vivo: HTTP 200, JS ejecutado, sin errores de consola.
- PWA en vivo: HTTP 200, service worker activo con scope
  `/factronics-hub/tecnico/`, sin errores de consola.
- Manifest y `sw.js`: HTTP 200.
- Capturas en vivo: `live-portal.png`, `live-pwa.png`; log: `live-check.log`.

## E2E y accesibilidad

Incluye:

- Portal: portada, CTA, APK deshabilitado, ES/EN, tema, roadmap, legal, 404 y skip link.
- PWA: manifest, service worker activo, recarga offline, módulos, pantalla offline,
  Dexie persistente, idioma y tema.
- Responsive: 360x800, 768x1024, 1366x768, 1920x1080 y 3840x2160, sin overflow horizontal.
- axe: 4 superficies sin violaciones serias/críticas.

Capturas:

- `portal-360x800.png`, `portal-768x1024.png`, `portal-1366x768.png`,
  `portal-1920x1080.png`, `portal-3840x2160.png`.
- `pwa-360x800.png`, `pwa-768x1024.png`, `pwa-1366x768.png`,
  `pwa-1920x1080.png`, `pwa-3840x2160.png`.

## Lighthouse

| Superficie | Performance | Accesibilidad | Best practices | SEO |
| ---------- | ----------: | ------------: | -------------: | --: |
| Portal     |          99 |           100 |            100 | 100 |
| PWA        |          99 |           100 |            100 | 100 |

Lighthouse 12 ya no emite categoría PWA; la instalabilidad se verificó con manifest,
service worker activo y recarga offline en Playwright. Reportes en `lighthouse/`.

## Android

- `:app:assembleDebug`: **BUILD SUCCESSFUL**.
- `:app:testDebugUnitTest`: **1/1**.
- `:app:connectedDebugAndroidTest`: **1/1** en el teléfono.
- APK instalado con `adb install -r -t -g`.
- App abierta y capturada: `android-home.png`.
- UI dump: `android-ui.xml`.

MIUI bloqueó la primera instalación con `INSTALL_FAILED_USER_RESTRICTED`. Se resolvió
habilitando la instalación por USB y reintentando. No se usó ningún bypass.

## Backend

- Migraciones escritas, **no aplicadas**.
- `code_hash` y `fingerprint_hash` excluidos de los grants del cliente.
- `audit_log` append-only.
- Límite de dos dispositivos por trigger.
- La verificación es estática; probar en Supabase real requiere `supabase login` y
  autorización.

## Evidencia

- `verify.log`: salida completa de la verificación local.
- `e2e.log`: Playwright.
- `npm-build.log`: build web.
- `android-build.log`, `android-tests.log`, `android-connected-tests.log`.
- `lighthouse.log` y reportes.
- `rls-check.txt`: verificación estática de RLS.
- `live-check.log`, `live-portal.png`, `live-pwa.png`: verificación del sitio público.
- Capturas responsive y UI dump citados arriba.

## Bloqueos y pendientes

1. La publishable key real de Supabase no está configurada → modo demo.
2. Supabase CLI no autenticado → migraciones no aplicadas.
3. Licencia legal del código pendiente.
4. Sin logos/fotos oficiales → marca tipográfica provisional.
5. Tag `f0` y release se crean al cerrar la sesión, después de este commit.
