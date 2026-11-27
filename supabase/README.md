# Supabase — Factronics Hub

Proyecto: `slikbnhbigxogzvzkhpa`
URL: `https://slikbnhbigxogzvzkhpa.supabase.co`

## Estado F0

- Las migraciones están escritas y versionadas en `supabase/migrations/`.
- **No se han aplicado** a Supabase.
- No se ha usado ni se usará la secret key en esta sesión.
- El portal sigue en modo demo porque `.env.local` no tiene la publishable key real.

## Aplicar las migraciones (requiere autorización)

```powershell
npx supabase --version
npx supabase login
npx supabase link --project-ref slikbnhbigxogzvzkhpa
npx supabase db push --dry-run
npx supabase db push
```

No ejecutes `db push` sin revisar el `--dry-run` y sin autorización explícita.

## Bootstrap del primer administrador

Después de crear el usuario en **Authentication > Users**, ejecuta esto en el SQL
Editor de Supabase, reemplazando los UUID. El usuario debe existir en
`auth.users` para que el trigger cree su `profiles`.

```sql
-- 1) Organización Factronics
insert into public.organizations (type, name, slug, country_code, timezone)
values ('factronics', 'Factronics Venezuela', 'factronics-ve', 'VE', 'America/Caracas')
returning id;

-- 2) Membership owner (reemplazar los UUID)
insert into public.memberships (org_id, user_id, role, is_active)
values ('ORG_UUID', 'USER_UUID', 'org_owner', true);
```

El rol `platform_admin` solo se asigna con `service_role` o SQL administrativo.
Las políticas RLS impiden que un cliente autenticado se asigne ese rol.

## Verificación rápida de RLS

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in (
    'organizations', 'profiles', 'memberships', 'devices',
    'daily_licenses', 'license_events', 'audit_log', 'content_entitlements'
  )
order by tablename;
```

Todas deben mostrar `rowsecurity = true`.

## Reglas de seguridad

- `code_hash` nunca se guarda en claro ni se concede al cliente.
- `fingerprint_hash` nunca se concede al cliente.
- La emisión, canje, revocación y activación de dispositivos van por Edge
  Functions con `service_role` en F2.
- El secreto HMAC/pepper de la licencia vive solo en Supabase Secrets.
- No copies la secret key a `.env.local` ni a la PWA.
- `audit_log` es append-only por trigger.
- La licencia diaria es propia de Factronics; no se reimplementa la de Videojet.

## Edge Functions previstas (F2)

Ver `supabase/functions/README.md`. En F0 no hay funciones desplegadas.
