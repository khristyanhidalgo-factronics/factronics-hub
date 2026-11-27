import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const source = join(root, 'ROADMAP.json')
const targetDir = join(root, 'apps', 'portal', 'public')
const target = join(targetDir, 'roadmap.json')

mkdirSync(targetDir, { recursive: true })
copyFileSync(source, target)
console.log('ROADMAP.json copiado a apps/portal/public/roadmap.json')
