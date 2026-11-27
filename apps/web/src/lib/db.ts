import Dexie, { type Table } from 'dexie'

export interface Preference {
  key: string
  value: string
  updatedAt: string
}

export class FactronicsDatabase extends Dexie {
  preferences!: Table<Preference, string>

  constructor() {
    super('factronics-hub')
    this.version(1).stores({
      preferences: 'key, updatedAt',
    })
  }
}

export const db = new FactronicsDatabase()

export async function getPreference(key: string): Promise<string | null> {
  const row = await db.preferences.get(key)
  return row?.value ?? null
}

export async function setPreference(key: string, value: string): Promise<void> {
  await db.preferences.put({
    key,
    value,
    updatedAt: new Date().toISOString(),
  })
}

export async function deletePreference(key: string): Promise<void> {
  await db.preferences.delete(key)
}
