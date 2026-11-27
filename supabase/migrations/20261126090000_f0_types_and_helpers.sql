-- F0 · Fundaciones
-- Tipos, funciones auxiliares y triggers base.
-- Este archivo NO se ha aplicado a Supabase: requiere autorización y `supabase login`.

create type public.organization_type as enum ('factronics', 'distributor', 'client');
create type public.membership_role as enum (
  'platform_admin',
  'org_owner',
  'org_admin',
  'instructor',
  'technician',
  'viewer'
);
create type public.device_status as enum ('pending', 'active', 'revoked', 'lost');
create type public.daily_license_status as enum ('issued', 'redeemed', 'failed', 'revoked', 'expired');
create type public.license_event_type as enum ('issued', 'redeemed', 'failed', 'revoked', 'expired');
create type public.entitlement_status as enum ('granted', 'revoked', 'expired');
create type public.content_type as enum (
  'manual',
  'parts',
  'faults',
  'calculator',
  '3d',
  'course',
  'exam',
  'bundle'
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Helpers SECURITY DEFINER: evitan recursión de RLS en memberships y permiten
-- comprobar pertenencia sin exponer filas de otras organizaciones.
create or replace function public.is_org_member(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships m
    where m.org_id = target_org
      and m.user_id = auth.uid()
      and m.is_active
  );
$$;

create or replace function public.is_org_admin(target_org uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships m
    where m.org_id = target_org
      and m.user_id = auth.uid()
      and m.is_active
      and m.role in ('platform_admin', 'org_owner', 'org_admin')
  );
$$;

create or replace function public.is_platform_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships m
    where m.user_id = auth.uid()
      and m.is_active
      and m.role = 'platform_admin'
  );
$$;

create or replace function public.shares_org_with(target_user uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.memberships mine
    join public.memberships other on other.org_id = mine.org_id
    where mine.user_id = auth.uid()
      and mine.is_active
      and other.user_id = target_user
      and other.is_active
  );
$$;

revoke all on function public.set_updated_at() from public, anon;
revoke all on function public.is_org_member(uuid) from public, anon;
revoke all on function public.is_org_admin(uuid) from public, anon;
revoke all on function public.is_platform_admin() from public, anon;
revoke all on function public.shares_org_with(uuid) from public, anon;

grant execute on function public.is_org_member(uuid) to authenticated, service_role;
grant execute on function public.is_org_admin(uuid) to authenticated, service_role;
grant execute on function public.is_platform_admin() to authenticated, service_role;
grant execute on function public.shares_org_with(uuid) to authenticated, service_role;
