# Factronics Hub

[![CI](https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/khristyanhidalgo-factronics/factronics-hub/actions/workflows/ci.yml)

Portal público, PWA offline-first y app Android nativa para el ecosistema técnico de
**Factronics Venezuela**, distribuidor oficial de Videojet.

> **Estado F0 — completada.** Portal, PWA, Android, esquema Supabase y CI están
> desplegados y verificados. Los módulos técnicos se construyen fase por fase. No hay
> contenido propietario en este repositorio.

## Enlaces

- Portal: `https://khristyanhidalgo-factronics.github.io/factronics-hub/`
- PWA: `https://khristyanhidalgo-factronics.github.io/factronics-hub/tecnico/`
- CI: `https://github.com/khristyanhidalgo-factronics/factronics-hub/actions`
- Repo privado de contenido: `factronics-vj-content`
- Roadmap: [`ROADMAP.md`](./ROADMAP.md)
- Gobierno: [`AGENTS.md`](./AGENTS.md)
- Decisiones: [`DECISIONS.md`](./DECISIONS.md)
- Handoff F1: [`docs/handoff/F1.md`](./docs/handoff/F1.md)

## Qué incluye F0

- Monorepo npm workspaces con portal React/Vite, PWA React/Vite + Workbox + Dexie y
  app Android Kotlin/Compose.
- Paquetes compartidos: `domain`, `content`, `ui` e `i18n` (ES/EN).
- Portal con tema claro/oscuro, navegación, dashboard de roadmap y páginas legales.
- PWA instalable, manifest, service worker, shell offline, Dexie y ajustes locales.
- Android `com.factronics.hub`, `minSdk 30`, `targetSdk 35`, APK debug y prueba Compose.
- Migraciones Supabase con RLS multi-tenant para ocho tablas y licencia diaria propia.
- CI con lint, tipos, tests, E2E, axe, Lighthouse, build Android y GitHub Pages.
- Documentos de gobierno, ADRs, changelog, handoff y evidencias.

## Requisitos

- Node 22.12+ (probado con Node 24)
- npm 10+ (probado con npm 11)
- JDK 17 y Android SDK 35 para la app
- ADB para instalar en un teléfono

## Arranque

```powershell
npm install
Copy-Item .env.example .env.local
# Completa SUPABASE_PUBLISHABLE_KEY con la clave pública real.
npm run dev
```

`npm run dev` inicia portal (`http://localhost:5173`) y PWA (`http://localhost:5174`).
Sin publishable key, el portal y la PWA funcionan en **modo demo** y lo indican en la UI.

## Comandos

```powershell
npm run verify               # formato, lint, tipos, unit, i18n, schemas, RLS, build, E2E
npm run build                # portal + PWA
npm run test                 # Vitest de todos los workspaces
npm run test:e2e             # Playwright (incluye offline, axe y 5 viewports)
npm run audit:lighthouse     # Lighthouse portal + PWA
npm run roadmap:render       # regenera ROADMAP.md y docs/roadmap/F*.md
npm run check:secrets        # busca claves y binarios sensibles
```

Android:

```powershell
cd apps/android
.\gradlew.bat :app:assembleDebug
.\gradlew.bat :app:testDebugUnitTest
.\gradlew.bat :app:connectedDebugAndroidTest   # requiere teléfono/emulador
adb install -r app\build\outputs\apk\debug\app-debug.apk
```

## Estructura

```text
factronics-hub/
  apps/
    portal/        React + Vite + TS + Tailwind
    web/           PWA offline-first + Dexie + Workbox
    android/       Kotlin + Jetpack Compose
  packages/
    domain/        reglas de negocio, progreso, roles, validación de licencia
    content/       esquemas Zod, contrato Android, roadmap
    ui/            design system compartido
    i18n/          catálogos ES/EN y provider
  supabase/
    migrations/    SQL con RLS, sin aplicar en F0
    functions/     README de funciones previstas para F2
  tools/
    scripts/       roadmap, i18n, schemas, RLS, secretos, iconos
    lighthouse/    configuración de auditoría
  docs/
    adr/           decisiones de arquitectura
    handoff/       prompt exacto de la siguiente fase
    roadmap/       detalle generado desde ROADMAP.json
    evidence/f0/   capturas, logs y resumen de verificación
  content-local/   ignorado; enlace local al material propietario
```

## Seguridad y contenido

- `.env.local` está ignorado y **no se commitea**.
- En el cliente solo existe la **publishable key**. La secret key y `service_role`
  viven exclusivamente en Supabase/Edge Functions.
- No hay manuales, imágenes de manuales, videos, STEP ni claves en este repo.
- El contenido real vive en `factronics-vj-content` o en la carpeta local enlazada.
- Toda pieza técnica necesita `source_ref` y revisión. Si falta, se marca `PENDIENTE`.
- Los certificados son de **Factronics Academy**, no de Videojet.
- La licencia diaria es propia de Factronics; no se reimplementa la de Videojet.

## Licencia del código

La licencia legal del código **está pendiente de decisión**. No se concede permiso de
reutilización hasta que se publique una licencia explícita. Ver
[`docs/adr/0007-licencia-legal-pendiente.md`](./docs/adr/0007-licencia-legal-pendiente.md).

## Contacto

Khristyan Hidalgo · `khristyan.hidalgo@factronics.com.ve`
