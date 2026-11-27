# Changelog

Todos los cambios relevantes se documentan aquí. Formato basado en
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado semántico.

## [0.1.0] — 2026-11-26 — F0 Fundaciones

### Agregado

- Repositorio público `factronics-hub` y repositorio privado `factronics-vj-content`.
- Monorepo npm workspaces:
  - `apps/portal` (React + Vite + TS + Tailwind + TanStack Query + Zustand).
  - `apps/web` (PWA con Workbox, Dexie, manifest, service worker y shell offline).
  - `apps/android` (Kotlin + Jetpack Compose, `com.factronics.hub`).
  - `packages/domain`, `packages/content`, `packages/ui`, `packages/i18n`.
- Roadmap maestro en `ROADMAP.json` con 12 fases y 61 subfases verificables; generación
  automática de `ROADMAP.md` y `docs/roadmap/F*.md`.
- Portal con identidad Factronics Hub, tema claro/oscuro, i18n ES/EN, dashboard de
  progreso y páginas de roadmap y legal.
- PWA con manifest instalable, service worker, pantalla offline, ajustes persistentes
  con Dexie e i18n ES/EN.
- App Android con pantalla de fundación, icono adaptativo, JUnit y Compose UI Test.
- Migraciones Supabase para `organizations`, `profiles`, `memberships`, `devices`,
  `daily_licenses`, `license_events`, `audit_log` y `content_entitlements` con RLS.
- Helpers de seguridad, límite de dos dispositivos, auditoría append-only y
  verificación estática de RLS.
- CI con formato, lint, typecheck, unitarios, i18n, esquemas, RLS, secretos, build,
  E2E, axe, Lighthouse, Android y despliegue a GitHub Pages.
- CI en verde y portal/PWA desplegados en GitHub Pages; service worker verificado en vivo.
- Evidencias F0: capturas de 5 viewports, capturas en vivo, captura Android, logs de build
  y pruebas.
- Documentos de gobierno: `AGENTS.md`, `DECISIONS.md`, ADRs, `SESSION_HANDOFF.json` y
  `docs/handoff/F1.md`.

### Seguridad

- `.env.local` ignorado; solo la publishable key llega al cliente.
- `code_hash` y `fingerprint_hash` no se conceden a usuarios autenticados.
- No hay secret key, PAT, keystore, APK, manuales ni STEP en Git.
- Contenido propietario separado en repo privado / carpeta local ignorada.

### Pendiente / limitaciones conocidas

- La publishable key real de Supabase no está configurada; la UI está en modo demo.
- Las migraciones no se han aplicado a Supabase.
- La licencia diaria completa (emisión, canje, token, gracia) es F2.
- La calculadora, partes, 3D, academia y biblioteca son fases posteriores.
- La licencia legal del código y los textos legales definitivos están pendientes.
- No se publica APK en F0; el botón queda “Próximamente”.
