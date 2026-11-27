import { describe, expect, it } from 'vitest'
import { en, es } from './catalogs'
import { createTranslator, interpolate } from './translator'

function placeholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? '').sort()
}

describe('catálogos ES/EN', () => {
  it('tienen exactamente las mismas claves', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(es).sort())
  })

  it('no tienen mensajes vacíos', () => {
    for (const [key, value] of [...Object.entries(es), ...Object.entries(en)]) {
      expect(value.trim(), key).not.toBe('')
    }
  })

  it('mantienen los mismos marcadores de interpolación', () => {
    for (const key of Object.keys(es) as Array<keyof typeof es>) {
      expect(placeholders(en[key]), key).toEqual(placeholders(es[key]))
    }
  })
})

describe('translator', () => {
  it('interpola variables sin perder texto', () => {
    const t = createTranslator('es')
    expect(t('common.progressDetail', { completed: 6, total: 61, percent: 10 })).toBe(
      '6 de 61 subfases completadas (10%)',
    )
  })

  it('cambia de idioma', () => {
    expect(createTranslator('en')('common.home')).toBe('Home')
    expect(createTranslator('es')('common.home')).toBe('Inicio')
  })

  it('deja intactos los marcadores sin valor', () => {
    expect(interpolate('Hola {name}', {})).toBe('Hola {name}')
  })
})
