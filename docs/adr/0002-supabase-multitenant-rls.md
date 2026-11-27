# ADR 0002 — Supabase multi-tenant con RLS

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

Factronics, distribuidores y clientes comparten plataforma. Los datos deben quedar
aislados por organización y los permisos deben depender del rol.

## Decisión

- Supabase Auth + Postgres + RLS.
- `organizations`, `profiles`, `memberships` como base del tenant.
- `org_id` en todas las tablas operativas.
- Helpers `SECURITY DEFINER` (`is_org_member`, `is_org_admin`, `is_platform_admin`,
  `shares_org_with`) con `search_path = ''` para evitar recursión de RLS.
- Políticas por rol; `platform_admin` solo se asigna con `service_role`.
- Privilegios de columna: `code_hash` y `fingerprint_hash` nunca se conceden al cliente.
- Escrituras sensibles (licencias, activación/revocación de dispositivos, auditoría) van
  por Edge Functions con `service_role`.

## Consecuencias

- Un usuario sin membership no ve datos.
- Los administradores de una organización no pueden escalar a `platform_admin` desde el
  cliente.
- Las migraciones deben aplicarse con revisión y `supabase login`; no se aplican solas.
- RLS debe probarse con usuarios reales en F2; la verificación de F0 es estática.
