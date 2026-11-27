# ADR 0005 — Separación de contenido público y privado

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

El inventario local contiene manuales, IPB, boletines, imágenes, videos y CAD
propietarios. El repositorio público no puede contener ese material.

## Decisión

- `factronics-hub` (público): código, esquemas, contenido demo, documentación y metadata.
- `factronics-vj-content` (privado): contenido real, packs, 3D y material autorizado.
- `content-local/` en el repo público está ignorado y enlaza localmente a la carpeta de
  documentos; no se commitea.
- La ingesta real ocurre en F11 (o antes solo con autorización explícita) y cada dato
  lleva `source_ref`.

## Consecuencias

- El repo público se puede compartir sin exponer material de Videojet/Factronics.
- La PWA no puede descargar contenido propietario sin entitlement y URL firmada (F7).
- Las capturas de UI son propias y sí pueden publicarse.
