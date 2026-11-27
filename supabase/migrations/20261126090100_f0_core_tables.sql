-- F0 · Fundaciones
-- Tablas multi-tenant. Ninguna tabla guarda códigos de licencia en claro.
-- El algoritmo de emisión/canje vive en Edge Functions (F2), nunca en el cliente.

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  parent_org_id uuid references public.organizations (id) on delete restrict,
  type public.organization_type not null,
  name text not null check (char_length(name) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,62}$'),
  country_code char(2) not null default 'VE',
  timezone text not null default 'America/Caracas',
  is_active boolean not null default true,
  settings jsonb not null default '{}'::jsonb check (jsonb_typeof(settings) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint organizations_not_own_parent check (parent_org_id is null or parent_org_id <> id)
);

comment on table public.organizations is
  'Tenants de Factronics Hub: Factronics, distribuidores y clientes.';
comment on column public.organizations.timezone is
  'Zona horaria usada para la vigencia diaria de la licencia.';

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '' check (char_length(full_name) <= 160),
  email text,
  locale text not null default 'es' check (char_length(locale) between 2 and 10),
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_seen_at timestamptz
);

comment on table public.profiles is
  'Perfil público mínimo. Se crea automáticamente desde auth.users.';

create table public.memberships (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.membership_role not null default 'technician',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (org_id, user_id)
);

comment on table public.memberships is
  'Relación usuario-organización-rol. Un usuario puede pertenecer a varias organizaciones.';

create table public.devices (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  fingerprint_hash text not null check (char_length(fingerprint_hash) between 32 and 256),
  label text not null default '' check (char_length(label) <= 80),
  platform text not null default 'unknown' check (platform in ('android', 'ios', 'web', 'tv', 'unknown')),
  app_version text,
  status public.device_status not null default 'pending',
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (org_id, user_id, fingerprint_hash)
);

comment on table public.devices is
  'Dispositivos registrados. La huella se guarda solo como hash; máximo dos activos por usuario.';
comment on column public.devices.fingerprint_hash is
  'Hash de la huella del dispositivo. Nunca se almacena ni se expone la huella en claro.';

create table public.daily_licenses (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  device_id uuid not null references public.devices (id) on delete restrict,
  code_hash text not null check (char_length(code_hash) between 32 and 256),
  issued_for_date date not null,
  expires_at timestamptz not null,
  attempt_count integer not null default 0 check (attempt_count between 0 and 5),
  max_attempts integer not null default 5 check (max_attempts between 1 and 5),
  status public.daily_license_status not null default 'issued',
  issued_at timestamptz not null default now(),
  redeemed_at timestamptz,
  revoked_at timestamptz,
  revoked_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint daily_licenses_expiry_after_issue check (expires_at > issued_at),
  constraint daily_licenses_attempts_within_limit check (attempt_count <= max_attempts)
);

comment on table public.daily_licenses is
  'Licencia diaria propia de Factronics. El código de seis dígitos NUNCA se guarda en claro.';
comment on column public.daily_licenses.code_hash is
  'Hash/HMAC del código diario. El algoritmo y el secreto viven solo en el backend.';
comment on column public.daily_licenses.issued_for_date is
  'Fecha local de la organización, calculada por el backend con organizations.timezone.';

create table public.license_events (
  id bigint generated always as identity primary key,
  license_id uuid not null references public.daily_licenses (id) on delete cascade,
  org_id uuid not null references public.organizations (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete set null,
  device_id uuid references public.devices (id) on delete set null,
  event_type public.license_event_type not null,
  attempt_number integer,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_at timestamptz not null default now()
);

comment on table public.license_events is
  'Auditoría de emisión, canje, fallo, revocación y expiración. metadata no debe incluir el código.';

create table public.audit_log (
  id bigint generated always as identity primary key,
  org_id uuid references public.organizations (id) on delete set null,
  actor_user_id uuid references public.profiles (id) on delete set null,
  actor_device_id uuid references public.devices (id) on delete set null,
  action text not null check (char_length(action) between 2 and 80),
  entity_type text not null check (char_length(entity_type) between 2 and 80),
  entity_id text,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  ip_hash text,
  created_at timestamptz not null default now()
);

comment on table public.audit_log is
  'Registro append-only: quién, qué, cuándo y desde qué dispositivo. Sin IP en claro.';

create table public.content_entitlements (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  content_key text not null check (content_key ~ '^[a-z0-9][a-z0-9._-]{1,119}$'),
  content_type public.content_type not null,
  status public.entitlement_status not null default 'granted',
  granted_by uuid references public.profiles (id) on delete set null,
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  revoked_at timestamptz,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  unique (org_id, content_key)
);

comment on table public.content_entitlements is
  'Qué contenido puede descargar cada organización. Se valida en Storage/Edge Functions.';

-- Índices de consulta y de negocio.
create index memberships_user_id_idx on public.memberships (user_id);
create index memberships_org_id_idx on public.memberships (org_id);
create index devices_user_status_idx on public.devices (user_id, status);
create index devices_org_id_idx on public.devices (org_id);
create unique index daily_licenses_one_open_per_day_idx
  on public.daily_licenses (user_id, device_id, issued_for_date)
  where status in ('issued', 'redeemed');
create index daily_licenses_user_date_idx on public.daily_licenses (user_id, issued_for_date desc);
create index daily_licenses_org_date_idx on public.daily_licenses (org_id, issued_for_date desc);
create index daily_licenses_expiry_idx on public.daily_licenses (status, expires_at);
create index license_events_license_idx on public.license_events (license_id, created_at desc);
create index license_events_org_idx on public.license_events (org_id, created_at desc);
create index audit_log_org_idx on public.audit_log (org_id, created_at desc);
create index audit_log_actor_idx on public.audit_log (actor_user_id, created_at desc);
create index content_entitlements_org_status_idx on public.content_entitlements (org_id, status);
create index content_entitlements_key_idx on public.content_entitlements (content_key);

-- updated_at automático.
create trigger organizations_set_updated_at
  before update on public.organizations
  for each row execute function public.set_updated_at();
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger memberships_set_updated_at
  before update on public.memberships
  for each row execute function public.set_updated_at();
create trigger devices_set_updated_at
  before update on public.devices
  for each row execute function public.set_updated_at();
create trigger daily_licenses_set_updated_at
  before update on public.daily_licenses
  for each row execute function public.set_updated_at();
create trigger content_entitlements_set_updated_at
  before update on public.content_entitlements
  for each row execute function public.set_updated_at();

-- Perfil automático al crear un usuario en Supabase Auth.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email, locale)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.email,
    coalesce(nullif(new.raw_user_meta_data ->> 'locale', ''), 'es')
  )
  on conflict (id) do update
    set email = excluded.email,
        updated_at = now();
  return new;
end;
$$;

revoke all on function public.handle_new_user() from public, anon;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Límite de dos dispositivos activos o pendientes por usuario.
create or replace function public.enforce_device_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  active_count integer;
begin
  if new.status not in ('pending', 'active') then
    return new;
  end if;
  if tg_op = 'UPDATE' and old.status = new.status then
    return new;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(new.user_id::text, 0));

  select count(*)
    into active_count
    from public.devices d
   where d.user_id = new.user_id
     and d.status in ('pending', 'active')
     and d.id <> new.id;

  if active_count >= 2 then
    raise exception 'device_limit_reached: máximo dos dispositivos activos por usuario'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke all on function public.enforce_device_limit() from public, anon;

create trigger devices_enforce_limit
  before insert or update of status on public.devices
  for each row execute function public.enforce_device_limit();

-- La licencia debe pertenecer al dispositivo, usuario y organización correctos.
create or replace function public.validate_license_scope()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  matches boolean;
begin
  select exists (
    select 1
      from public.devices d
     where d.id = new.device_id
       and d.user_id = new.user_id
       and d.org_id = new.org_id
       and d.status in ('pending', 'active')
  ) into matches;

  if not matches then
    raise exception 'invalid_license_scope: dispositivo, usuario u organización no coinciden'
      using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke all on function public.validate_license_scope() from public, anon;

create trigger daily_licenses_validate_scope
  before insert or update of device_id, user_id, org_id on public.daily_licenses
  for each row execute function public.validate_license_scope();

-- Audit log inmutable.
create or replace function public.prevent_audit_mutation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  raise exception 'audit_log_append_only: la auditoría no se modifica ni se elimina'
    using errcode = 'P0001';
end;
$$;

revoke all on function public.prevent_audit_mutation() from public, anon;

create trigger audit_log_no_update_delete
  before update or delete on public.audit_log
  for each row execute function public.prevent_audit_mutation();
