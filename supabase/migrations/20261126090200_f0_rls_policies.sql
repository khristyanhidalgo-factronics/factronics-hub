-- F0 · Fundaciones
-- RLS multi-tenant y privilegios mínimos.
-- Regla: el cliente autenticado solo ve su organización y sus propios datos.
-- Escrituras sensibles (licencias, auditoría, activación de dispositivos) van por
-- Edge Functions con service_role en F2.

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.memberships enable row level security;
alter table public.devices enable row level security;
alter table public.daily_licenses enable row level security;
alter table public.license_events enable row level security;
alter table public.audit_log enable row level security;
alter table public.content_entitlements enable row level security;

-- ORGANIZATIONS
create policy organizations_select on public.organizations
  for select to authenticated
  using (public.is_org_member(id) or public.is_platform_admin());

create policy organizations_update on public.organizations
  for update to authenticated
  using (public.is_org_admin(id) or public.is_platform_admin())
  with check (public.is_org_admin(id) or public.is_platform_admin());

-- PROFILES
create policy profiles_select on public.profiles
  for select to authenticated
  using (
    id = auth.uid()
    or public.shares_org_with(id)
    or public.is_platform_admin()
  );

create policy profiles_update_self on public.profiles
  for update to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

-- MEMBERSHIPS
create policy memberships_select on public.memberships
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_org_admin(org_id)
    or public.is_platform_admin()
  );

create policy memberships_insert on public.memberships
  for insert to authenticated
  with check (
    (public.is_org_admin(org_id) or public.is_platform_admin())
    and role <> 'platform_admin'
  );

create policy memberships_update on public.memberships
  for update to authenticated
  using (
    (public.is_org_admin(org_id) or public.is_platform_admin())
    and role <> 'platform_admin'
  )
  with check (
    (public.is_org_admin(org_id) or public.is_platform_admin())
    and role <> 'platform_admin'
  );

create policy memberships_delete on public.memberships
  for delete to authenticated
  using (
    (public.is_org_admin(org_id) or public.is_platform_admin())
    and role <> 'platform_admin'
  );

-- DEVICES
create policy devices_select on public.devices
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_org_admin(org_id)
    or public.is_platform_admin()
  );

create policy devices_insert_self on public.devices
  for insert to authenticated
  with check (user_id = auth.uid() and public.is_org_member(org_id));

create policy devices_update_self on public.devices
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- DAILY LICENSES
create policy daily_licenses_select on public.daily_licenses
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_org_admin(org_id)
    or public.is_platform_admin()
  );

-- LICENSE EVENTS
create policy license_events_select on public.license_events
  for select to authenticated
  using (
    user_id = auth.uid()
    or public.is_org_admin(org_id)
    or public.is_platform_admin()
  );

-- AUDIT LOG
create policy audit_log_select on public.audit_log
  for select to authenticated
  using (
    actor_user_id = auth.uid()
    or (org_id is not null and public.is_org_admin(org_id))
    or public.is_platform_admin()
  );

-- CONTENT ENTITLEMENTS
create policy content_entitlements_select on public.content_entitlements
  for select to authenticated
  using (public.is_org_member(org_id) or public.is_platform_admin());

create policy content_entitlements_insert on public.content_entitlements
  for insert to authenticated
  with check (public.is_org_admin(org_id) or public.is_platform_admin());

create policy content_entitlements_update on public.content_entitlements
  for update to authenticated
  using (public.is_org_admin(org_id) or public.is_platform_admin())
  with check (public.is_org_admin(org_id) or public.is_platform_admin());

create policy content_entitlements_delete on public.content_entitlements
  for delete to authenticated
  using (public.is_org_admin(org_id) or public.is_platform_admin());

-- Privilegios: se revoca todo a anon y a PUBLIC; se concede lo mínimo.
revoke all on table public.organizations from public, anon;
revoke all on table public.profiles from public, anon;
revoke all on table public.memberships from public, anon;
revoke all on table public.devices from public, anon;
revoke all on table public.daily_licenses from public, anon;
revoke all on table public.license_events from public, anon;
revoke all on table public.audit_log from public, anon;
revoke all on table public.content_entitlements from public, anon;

revoke all on table public.organizations from authenticated;
revoke all on table public.profiles from authenticated;
revoke all on table public.memberships from authenticated;
revoke all on table public.devices from authenticated;
revoke all on table public.daily_licenses from authenticated;
revoke all on table public.license_events from authenticated;
revoke all on table public.audit_log from authenticated;
revoke all on table public.content_entitlements from authenticated;

-- organizations: lectura de tenants propios; edición limitada de metadatos.
grant select on public.organizations to authenticated;
grant update (name, timezone, settings) on public.organizations to authenticated;

-- profiles: lectura según RLS; el usuario edita solo campos no sensibles.
grant select on public.profiles to authenticated;
grant update (full_name, avatar_url, locale, last_seen_at) on public.profiles to authenticated;

-- memberships: gestión por administradores de la organización (RLS).
grant select on public.memberships to authenticated;
grant insert (org_id, user_id, role, is_active) on public.memberships to authenticated;
grant update (role, is_active) on public.memberships to authenticated;
grant delete on public.memberships to authenticated;

-- devices: el hash de huella NUNCA se concede al cliente.
grant select (
  id, org_id, user_id, label, platform, app_version, status, last_seen_at, created_at, updated_at
) on public.devices to authenticated;
grant insert (org_id, user_id, fingerprint_hash, label, platform, app_version)
  on public.devices to authenticated;
grant update (label, app_version, last_seen_at) on public.devices to authenticated;

-- daily_licenses: el hash del código NUNCA se concede al cliente.
grant select (
  id, org_id, user_id, device_id, issued_for_date, expires_at, attempt_count,
  max_attempts, status, issued_at, redeemed_at, revoked_at, created_at, updated_at
) on public.daily_licenses to authenticated;

-- license_events: lectura; la escritura es solo backend.
grant select on public.license_events to authenticated;

-- audit_log: lectura; append-only y escritura solo backend.
grant select on public.audit_log to authenticated;

-- content_entitlements: gestión por administradores (RLS).
grant select on public.content_entitlements to authenticated;
grant insert (org_id, content_key, content_type, status, granted_by, expires_at, metadata)
  on public.content_entitlements to authenticated;
grant update (status, expires_at, revoked_at, metadata) on public.content_entitlements to authenticated;
grant delete on public.content_entitlements to authenticated;

-- service_role: operaciones de backend. No se usa en el cliente.
grant all on table public.organizations to service_role;
grant all on table public.profiles to service_role;
grant all on table public.memberships to service_role;
grant all on table public.devices to service_role;
grant all on table public.daily_licenses to service_role;
grant all on table public.license_events to service_role;
grant all on table public.audit_log to service_role;
grant all on table public.content_entitlements to service_role;
grant usage, select on sequence public.license_events_id_seq to service_role;
grant usage, select on sequence public.audit_log_id_seq to service_role;

comment on policy daily_licenses_select on public.daily_licenses is
  'El usuario ve sus licencias; los administradores ven su organización. code_hash no está concedido.';
comment on policy devices_select on public.devices is
  'El usuario ve sus dispositivos; los administradores ven su organización. fingerprint_hash no está concedido.';
