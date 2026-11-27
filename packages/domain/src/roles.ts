export const MEMBERSHIP_ROLES = [
  'platform_admin',
  'org_owner',
  'org_admin',
  'instructor',
  'technician',
  'viewer',
] as const

export type MembershipRole = (typeof MEMBERSHIP_ROLES)[number]

const MANAGEMENT_ROLES: ReadonlySet<MembershipRole> = new Set([
  'platform_admin',
  'org_owner',
  'org_admin',
])

const CONTENT_ROLES: ReadonlySet<MembershipRole> = new Set([
  'platform_admin',
  'org_owner',
  'org_admin',
  'instructor',
])

export function canManageOrganization(role: MembershipRole): boolean {
  return MANAGEMENT_ROLES.has(role)
}

export function canManageContent(role: MembershipRole): boolean {
  return CONTENT_ROLES.has(role)
}

export function isKnownRole(value: string): value is MembershipRole {
  return (MEMBERSHIP_ROLES as readonly string[]).includes(value)
}
