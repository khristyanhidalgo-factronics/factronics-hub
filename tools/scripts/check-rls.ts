import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { roadmapSchema } from '../../packages/content/src/roadmap'

const root = fileURLToPath(new URL('../..', import.meta.url))
const migrationsDir = join(root, 'supabase', 'migrations')
const tables = [
  'organizations',
  'profiles',
  'memberships',
  'devices',
  'daily_licenses',
  'license_events',
  'audit_log',
  'content_entitlements',
]

const files = readdirSync(migrationsDir)
  .filter((file) => file.endsWith('.sql'))
  .sort()
const sql = files.map((file) => readFileSync(join(migrationsDir, file), 'utf8')).join('\n')
const errors: string[] = []

if (files.length === 0) {
  errors.push('No hay migraciones .sql')
}

for (const table of tables) {
  if (
    !new RegExp(
      `alter\\s+table\\s+public\\.${table}\\s+enable\\s+row\\s+level\\s+security`,
      'i',
    ).test(sql)
  ) {
    errors.push(`${table}: falta enable row level security`)
  }

  const policyCount = [
    ...sql.matchAll(new RegExp(`create\\s+policy\\s+\\w+\\s+on\\s+public\\.${table}\\b`, 'gi')),
  ].length
  if (policyCount === 0) {
    errors.push(`${table}: no tiene políticas RLS`)
  }

  if (
    !new RegExp(
      `revoke\\s+all\\s+on\\s+table\\s+public\\.${table}\\s+from\\s+public,\\s*anon`,
      'i',
    ).test(sql)
  ) {
    errors.push(`${table}: falta revoke para public/anon`)
  }
}

const licenseGrant = sql.match(
  /grant\s+select\s*\(([\s\S]*?)\)\s*on\s+public\.daily_licenses\s+to\s+authenticated/i,
)
if (!licenseGrant) {
  errors.push('daily_licenses: falta grant select column-level')
} else if (/code_hash/i.test(licenseGrant[1] ?? '')) {
  errors.push('daily_licenses: code_hash no debe concederse al cliente')
}

const deviceGrant = sql.match(
  /grant\s+select\s*\(([\s\S]*?)\)\s*on\s+public\.devices\s+to\s+authenticated/i,
)
if (!deviceGrant) {
  errors.push('devices: falta grant select column-level')
} else if (/fingerprint_hash/i.test(deviceGrant[1] ?? '')) {
  errors.push('devices: fingerprint_hash no debe concederse al cliente')
}

for (const table of ['daily_licenses', 'license_events', 'audit_log']) {
  if (
    new RegExp(`grant\\s+insert\\s+on\\s+public\\.${table}\\s+to\\s+authenticated`, 'i').test(sql)
  ) {
    errors.push(`${table}: el cliente no debe insertar directamente`)
  }
}

if (!/create\s+table\s+public\.daily_licenses[\s\S]*?code_hash\s+text\s+not\s+null/i.test(sql)) {
  errors.push('daily_licenses: falta code_hash como único almacenamiento del código')
}
if (!/prevent_audit_mutation/i.test(sql)) {
  errors.push('audit_log: falta protección append-only')
}
if (!/enforce_device_limit/i.test(sql)) {
  errors.push('devices: falta límite de dos dispositivos')
}
if (/code\s+text\s+not\s+null/i.test(sql)) {
  errors.push('Hay una columna de código en claro; revisar')
}

const roadmap = roadmapSchema.parse(JSON.parse(readFileSync(join(root, 'ROADMAP.json'), 'utf8')))
if (roadmap.phases.length !== 12) {
  errors.push('ROADMAP.json debe tener 12 fases')
}

if (errors.length > 0) {
  console.error('RLS estático: FALLÓ')
  for (const error of errors) console.error(` - ${error}`)
  process.exit(1)
}

const policyTotal = [...sql.matchAll(/create\s+policy\s+\w+\s+on\s+public\./gi)].length
console.log(
  `RLS estático: OK (${tables.length} tablas, ${policyTotal} políticas, ${files.length} migraciones)`,
)
console.log('Nota: esto verifica patrones, no sustituye aplicar las migraciones en Supabase.')
console.log(
  `Migraciones: ${files
    .map((file) => relative(root, join(migrationsDir, file)).replace(/\\/g, '/'))
    .join(', ')}`,
)
