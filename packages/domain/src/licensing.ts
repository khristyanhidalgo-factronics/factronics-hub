import { z } from 'zod'

export const DAILY_CODE_LENGTH = 6

/**
 * Validación de formato del código diario Factronics.
 * Esto NO es el algoritmo de emisión ni de firma: ambos viven en el backend.
 */
export const dailyCodeSchema = z
  .string()
  .regex(/^\d{6}$/, 'El código diario debe tener exactamente seis dígitos')

export type DailyCode = z.infer<typeof dailyCodeSchema>

export function sanitizeDailyCodeInput(value: string): string {
  return value.replace(/\D/g, '').slice(0, DAILY_CODE_LENGTH)
}

export function isDailyCodeFormatValid(value: string): boolean {
  return dailyCodeSchema.safeParse(value).success
}

export type LicenseState = 'issued' | 'redeemed' | 'failed' | 'revoked' | 'expired'

export interface LicenseWindow {
  status: LicenseState
  expiresAt: string | Date
}

export function isLicenseUsable(license: LicenseWindow, now: Date = new Date()): boolean {
  if (license.status !== 'issued' && license.status !== 'redeemed') return false
  const expiresAt =
    license.expiresAt instanceof Date ? license.expiresAt : new Date(license.expiresAt)
  if (Number.isNaN(expiresAt.getTime())) return false
  return expiresAt.getTime() > now.getTime()
}
