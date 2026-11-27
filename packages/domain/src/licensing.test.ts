import { describe, expect, it } from 'vitest'
import {
  dailyCodeSchema,
  isDailyCodeFormatValid,
  isLicenseUsable,
  sanitizeDailyCodeInput,
} from './licensing'

describe('código diario Factronics', () => {
  it('acepta exactamente seis dígitos', () => {
    expect(dailyCodeSchema.safeParse('123456').success).toBe(true)
    expect(isDailyCodeFormatValid('000000')).toBe(true)
  })

  it('rechaza longitudes y caracteres inválidos', () => {
    for (const value of ['12345', '1234567', '12345a', '12 345', '', 'abcdef']) {
      expect(isDailyCodeFormatValid(value)).toBe(false)
    }
  })

  it('sanea la entrada sin inventar dígitos', () => {
    expect(sanitizeDailyCodeInput(' 12-34 56 ')).toBe('123456')
    expect(sanitizeDailyCodeInput('12ab34')).toBe('1234')
    expect(sanitizeDailyCodeInput('123456789')).toBe('123456')
  })
})

describe('ventana de licencia', () => {
  const now = new Date('2026-11-26T12:00:00.000Z')

  it('es usable solo si está emitida/canjeada y no expiró', () => {
    expect(
      isLicenseUsable({ status: 'redeemed', expiresAt: '2026-11-27T00:00:00.000Z' }, now),
    ).toBe(true)
    expect(isLicenseUsable({ status: 'issued', expiresAt: '2026-11-26T13:00:00.000Z' }, now)).toBe(
      true,
    )
  })

  it('no es usable si expiró exactamente en el instante evaluado', () => {
    expect(isLicenseUsable({ status: 'issued', expiresAt: now }, now)).toBe(false)
  })

  it('no es usable si está revocada, fallida o expirada', () => {
    const future = '2026-11-27T00:00:00.000Z'
    expect(isLicenseUsable({ status: 'revoked', expiresAt: future }, now)).toBe(false)
    expect(isLicenseUsable({ status: 'failed', expiresAt: future }, now)).toBe(false)
    expect(isLicenseUsable({ status: 'expired', expiresAt: future }, now)).toBe(false)
  })

  it('rechaza fechas inválidas', () => {
    expect(isLicenseUsable({ status: 'issued', expiresAt: 'no-es-fecha' }, now)).toBe(false)
  })
})
