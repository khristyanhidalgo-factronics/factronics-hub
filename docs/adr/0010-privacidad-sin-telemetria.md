# ADR 0010 — Privacidad sin telemetría por defecto

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

La plataforma maneja datos de técnicos y organizaciones. La confianza es un requisito
del producto, no un extra.

## Decisión

- Sin telemetría ni analítica de terceros por defecto.
- Preferencias y datos de dispositivo demo en Dexie (local).
- Sin recolección de datos personales en F0.
- En F2 se definirán consentimiento, exportación y borrado antes de habilitar cuentas.
- `audit_log` guarda hash de IP, no IP en claro.
- El QR de perfil (F8) tendrá campos públicos configurables.

## Consecuencias

- Las métricas serán agregadas y opt-in cuando existan.
- La política de privacidad definitiva se revisa antes del release público.
- Cualquier analítica futura requiere ADR y aviso al usuario.
