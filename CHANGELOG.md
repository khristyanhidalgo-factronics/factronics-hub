# Changelog

Todos los cambios relevantes se documentan aquí. Formato basado en
[Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y versionado semántico.

## [0.2.0] — 2026-11-26 — F1 Portal público e identidad

### Agregado

- Home ampliado con propuesta de valor, misión, ecosistema, hitos verificables,
  novedades y bloque de confianza.
- Rutas públicas `#/historia`, `#/ecosistema`, `#/equipo`, `#/novedades`,
  `#/roadmap`, `#/roadmap/:phaseId` y `#/legal`.
- Historia verificable construida desde `ROADMAP.json`; relato fundacional y fechas de
  la empresa marcados como `PENDIENTE`.
- Ecosistema con los seis módulos, su fase, estado y entregables leídos del roadmap.
- Página de equipo con estado vacío honesto “equipo en incorporación”, sin nombres,
  roles ni fotos inventadas.
- Página de novedades enlazada con `CHANGELOG.md`, `docs/releases/` y los tags del
  repositorio.
- Roadmap con filtros por estado y fase, URL compartible, progreso del filtro y vista
  de detalle por fase.
- Navegación de escritorio y móvil con menú accesible, cierre con Escape, foco inicial,
  migas de pan y navegación por flechas para teclado y D-pad.
- 406 claves i18n con paridad ES/EN, incluyendo textos de las nuevas rutas.
- Legal y privacidad ampliados como borrador de trabajo, con tabla de datos legales
  `PENDIENTE` y aclaración de certificados de Factronics Academy.
- Pruebas unitarias del portal (18) y E2E de rutas, filtros, detalle de fase, menú
  móvil, D-pad, tema persistente, skip link y axe en nueve superficies.
- Capturas de evidencia de F1 en cinco viewports y capturas por ruta.
- Documento `docs/evidence/f1/content-review.md` con fuentes y pendientes.
- CI en verde (run 45932677450), GitHub Pages desplegado y nueve rutas verificadas en vivo
  sin errores de consola.

### Cambiado

- `ROADMAP.json` a versión 0.2.0, F1 completada y evidencia local registrada.
- Footer con enlaces a todas las secciones, CHANGELOG, releases y versión derivada del
  roadmap.
- `404` rediseñado con rutas de recuperación.
- `index.html` con título y descripción de F1.
- Configuración de Lighthouse con salida de evidencia F1 y sin la categoría PWA
  obsoleta de Lighthouse 12.

### Corregido

- Persistencia real del tema: el script de arranque y el store ahora leen el formato
  JSON de Zustand, evitando el destello de tema al recargar.
- Skip link compatible con `HashRouter`: enfoca el contenido sin cambiar la ruta.
- Etiquetas de navegación del footer diferenciadas para lectores de pantalla.

### Seguridad

- Sin secret keys, PAT, keystore, APK ni contenido propietario en el repo público.
- Sin telemetría; solo `localStorage` para tema e idioma.
- Sin datos legales, personas, logos ni fotos inventadas.

### Pendiente / limitaciones conocidas

- El corpus narrativo del roadmap se mantiene en español como fuente canónica; la
  interfaz está en ES/EN y la página lo advierte.
- Los datos legales del titular y la revisión legal profesional siguen `PENDIENTE`.
- La autorización escrita de marca de Videojet sigue `PENDIENTE`.
- PWA autenticada, licencia diaria y backend real son F2.
- La publishable key de Supabase sigue ausente; modo demo intencional.
- Las migraciones siguen sin aplicar.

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
