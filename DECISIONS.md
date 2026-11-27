# DECISIONS.md — decisiones de arquitectura

Las decisiones cerradas se documentan aquí y en `docs/adr/`. Cambiar una decisión
requiere un ADR nuevo que reemplace al anterior y actualización del roadmap.

| ID    | Decisión                                                                      | Estado    | ADR                                                 |
| ----- | ----------------------------------------------------------------------------- | --------- | --------------------------------------------------- |
| D-001 | Monorepo npm workspaces con apps y paquetes compartidos                       | Aceptada  | [0001](docs/adr/0001-monorepo-npm-workspaces.md)    |
| D-002 | Supabase Auth/Postgres/RLS multi-tenant por `org_id`                          | Aceptada  | [0002](docs/adr/0002-supabase-multitenant-rls.md)   |
| D-003 | Licencia diaria propia de Factronics (6 dígitos, backend + token firmado)     | Aceptada  | [0003](docs/adr/0003-licencia-diaria-factronics.md) |
| D-004 | Hosting estático en GitHub Pages + HashRouter                                 | Aceptada  | [0004](docs/adr/0004-github-pages-hashrouter.md)    |
| D-005 | Separación repo público / repo privado / `content-local`                      | Aceptada  | [0005](docs/adr/0005-separacion-contenido.md)       |
| D-006 | Marca tipográfica provisional; sin logos ni fotos inventadas                  | Aceptada  | [0006](docs/adr/0006-marca-provisional.md)          |
| D-007 | Licencia legal del código pendiente de decisión                               | Pendiente | [0007](docs/adr/0007-licencia-legal-pendiente.md)   |
| D-008 | Android teléfono/tablet/TV, `minSdk 30`, `targetSdk 35`, `com.factronics.hub` | Aceptada  | [0008](docs/adr/0008-android-min30-target35.md)     |
| D-009 | i18n ES/EN en F0; los otros 11 idiomas después                                | Aceptada  | [0009](docs/adr/0009-i18n-es-en-f0.md)              |
| D-010 | `code_hash` y `fingerprint_hash` nunca se conceden al cliente                 | Aceptada  | [0002](docs/adr/0002-supabase-multitenant-rls.md)   |
| D-011 | Sin telemetría por defecto; datos locales en Dexie                            | Aceptada  | [0010](docs/adr/0010-privacidad-sin-telemetria.md)  |

## Decisiones operativas de F0

- El portal y la PWA funcionan en **modo demo** si no hay publishable key. No se
  inventan datos ni se simula una conexión.
- Las migraciones **no se aplican** sin autorización y `supabase login`.
- El APK de F0 es **debug**; la firma release y el keystore quedan para F9/F10.
- GitHub Pages publica el portal en la raíz y la PWA en `/tecnico/`.
- El contenido real no se ingiere en F0.

## Decisiones operativas de F1

- **Equipo en incorporación:** no se publican nombres, roles ni fotos hasta que
  Factronics entregue autorización escrita. La página `/equipo` muestra un estado
  vacío honesto y documenta qué falta.
- **Narrativa verificable:** la historia de la empresa se publica solo con fechas y
  documentos revisados. Mientras tanto, `/historia` muestra los hitos verificables del
  proyecto tomados de `ROADMAP.json`.
- **Roadmap como fuente canónica:** los títulos, objetivos y criterios de las fases se
  mantienen en español en `ROADMAP.json`. La interfaz y la navegación tienen paridad
  ES/EN; la traducción del corpus completo del roadmap queda para una fase posterior y
  se advierte en la propia página.
- **Datos legales pendientes:** el aviso legal es un borrador de F1. Razón social, RIF,
  domicilio, registro y jurisdicción se marcan `PENDIENTE`; no se inventan.
- **Marca y Videojet:** se mantiene la marca tipográfica provisional y la mención
  factual “Distribuidor oficial Videojet en Venezuela”, sin logos ni material de Videojet.
- **Sin contenido propietario:** el portal público no publica manuales, imágenes de
  manuales, videos, STEP, números de parte, fórmulas ni compatibilidades.
- **Rutas estáticas:** GitHub Pages sigue usando `HashRouter`; las rutas públicas son
  `#/historia`, `#/ecosistema`, `#/equipo`, `#/novedades`, `#/roadmap`,
  `#/roadmap/:phaseId` y `#/legal`, sin reescrituras de servidor.
- **Notas de versión:** `/novedades` enlaza a `CHANGELOG.md` y `docs/releases/` en el
  repositorio público; no se duplican resúmenes de release a mano en el código.
