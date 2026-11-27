import { describe, expect, it } from 'vitest'
import { MEMBERSHIP_ROLES, canManageContent, canManageOrganization, isKnownRole } from './roles'

describe('roles de membresía', () => {
  it('coincide con los roles del esquema SQL', () => {
    expect(MEMBERSHIP_ROLES).toEqual([
      'platform_admin',
      'org_owner',
      'org_admin',
      'instructor',
      'technician',
      'viewer',
    ])
  })

  it('solo los roles de gestión administran la organización', () => {
    expect(canManageOrganization('org_admin')).toBe(true)
    expect(canManageOrganization('org_owner')).toBe(true)
    expect(canManageOrganization('platform_admin')).toBe(true)
    expect(canManageOrganization('instructor')).toBe(false)
    expect(canManageOrganization('technician')).toBe(false)
    expect(canManageOrganization('viewer')).toBe(false)
  })

  it('instructores pueden gestionar contenido pero no la organización', () => {
    expect(canManageContent('instructor')).toBe(true)
    expect(canManageOrganization('instructor')).toBe(false)
  })

  it('rechaza roles desconocidos', () => {
    expect(isKnownRole('root')).toBe(false)
    expect(isKnownRole('technician')).toBe(true)
  })
})
