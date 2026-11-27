# ADR 0001 — Monorepo npm workspaces

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

Factronics Hub comparte reglas de negocio, esquemas, textos y componentes entre portal,
PWA y futuras integraciones. Los repositorios anteriores no se reutilizan.

## Decisión

Un solo repositorio público `factronics-hub` con npm workspaces:

- `apps/portal`, `apps/web`, `apps/android`
- `packages/domain`, `packages/content`, `packages/ui`, `packages/i18n`
- `supabase/`, `tools/`, `docs/`

Los paquetes TypeScript se consumen como fuente (`exports` a `src/index.ts`) y cada app
los compila con Vite/tsc. Android queda fuera de npm y se compila con Gradle.

## Consecuencias

- Una sola versión del dominio, la i18n y el design system.
- CI puede validar todo el monorepo en un job.
- El contenido propietario no vive aquí; se separa en otro repo.
- Cualquier publicación de paquetes requerirá un ADR posterior.
