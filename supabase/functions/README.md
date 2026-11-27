# Edge Functions — previstas para F2

En F0 **no hay funciones implementadas ni desplegadas**.

Funciones planificadas:

- `issue-daily-license`: genera un código de seis dígitos, guarda solo su hash y
  registra el evento. Requiere usuario, dispositivo y organización válidos.
- `redeem-daily-license`: valida el código con máximo cinco intentos, aplica
  rate limit y devuelve un token firmado de 24 horas.
- `revoke-license`: revoca usuario, dispositivo u organización con auditoría.
- `verify-certificate`: verifica la firma Ed25519 de un certificado Factronics
  Academy (F6).

Reglas obligatorias:

- El algoritmo y los secretos viven solo en el servidor.
- `service_role` solo en Supabase Secrets / variables de Edge Functions.
- El código nunca se registra en logs, eventos ni auditoría.
- Las respuestas no incluyen `code_hash` ni `fingerprint_hash`.
- Toda acción escribe en `license_events` y `audit_log`.
