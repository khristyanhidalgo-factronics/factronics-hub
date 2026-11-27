import { en, es } from '../../packages/i18n/src/catalogs'

const errors: string[] = []
const esKeys = Object.keys(es).sort()
const enKeys = Object.keys(en).sort()

if (JSON.stringify(esKeys) !== JSON.stringify(enKeys)) {
  errors.push('ES y EN no tienen las mismas claves')
}

for (const key of esKeys) {
  const esValue = es[key as keyof typeof es]
  const enValue = en[key as keyof typeof en]
  if (!esValue.trim()) errors.push(`ES vacío: ${key}`)
  if (!enValue.trim()) errors.push(`EN vacío: ${key}`)

  const placeholders = (value: string) =>
    [...value.matchAll(/\{(\w+)\}/g)]
      .map((match) => match[1])
      .sort()
      .join(',')
  if (placeholders(esValue) !== placeholders(enValue)) {
    errors.push(`Placeholders distintos: ${key}`)
  }
}

if (errors.length > 0) {
  console.error('i18n: FALLÓ')
  for (const error of errors) console.error(` - ${error}`)
  process.exit(1)
}

console.log(`i18n: OK (${esKeys.length} claves en ES y EN)`)
