# ADR 0003 — Licencia diaria Factronics

- **Estado:** aceptada
- **Fecha:** 2026-11-26

## Contexto

Se necesita una licencia diaria propia de Factronics para organizaciones,
distribuidores y clientes. No se debe reimplementar ni copiar la licencia de Videojet.

## Decisión

- Código de **seis dígitos**, válido hasta medianoche en la zona horaria de la
  organización.
- El backend genera el código, guarda solo `code_hash` y registra eventos.
- El canje devuelve un **token firmado de 24 horas**; sin internet hay gracia de 24–48 h.
- Máximo **cinco intentos** por código/dispositivo.
- Hasta **dos dispositivos activos** por usuario.
- Revocación de usuario, dispositivo u organización con auditoría.
- El algoritmo y los secretos viven solo en el servidor.

## Consecuencias

- El cliente nunca conoce el algoritmo ni el hash.
- F0 solo define el esquema y una interfaz mínima; emisión y canje son F2.
- Se necesita una prueba de borde de medianoche y una revisión de seguridad en F2.
- La licencia es de Factronics y los textos deben dejarlo claro.
