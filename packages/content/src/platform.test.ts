import { describe, expect, it } from 'vitest'
import { PLATFORM } from './platform'

describe('PLATFORM', () => {
  it('fija el contrato Android de F0', () => {
    expect(PLATFORM.androidPackage).toBe('com.factronics.hub')
    expect(PLATFORM.androidMinSdk).toBe(30)
    expect(PLATFORM.androidTargetSdk).toBe(35)
    expect(PLATFORM.androidAppName).toBe('Factronics Academy VJ')
  })

  it('prepara solo ES/EN en F0', () => {
    expect(PLATFORM.primaryLocale).toBe('es')
    expect(PLATFORM.locales).toEqual(['es', 'en'])
  })

  it('mantiene el modelo inicial y los siguientes', () => {
    expect(PLATFORM.initialModel).toBe('1880C')
    expect(PLATFORM.nextModels).toContain('1580C')
  })
})
