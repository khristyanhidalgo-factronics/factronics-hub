import { beforeEach, describe, expect, it } from 'vitest'
import { db, deletePreference, getPreference, setPreference } from './lib/db'

beforeEach(async () => {
  await db.preferences.clear()
})

describe('Dexie preferences', () => {
  it('guarda, lee y actualiza una preferencia', async () => {
    expect(await getPreference('deviceLabel')).toBeNull()
    await setPreference('deviceLabel', 'Taller 1')
    expect(await getPreference('deviceLabel')).toBe('Taller 1')
    await setPreference('deviceLabel', 'Taller 2')
    expect(await getPreference('deviceLabel')).toBe('Taller 2')
  })

  it('borra una preferencia', async () => {
    await setPreference('deviceLabel', 'Taller 1')
    await deletePreference('deviceLabel')
    expect(await getPreference('deviceLabel')).toBeNull()
  })
})
