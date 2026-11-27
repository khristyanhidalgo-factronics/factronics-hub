import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { roadmapSchema } from '../../packages/content/src/roadmap'
import { PLATFORM } from '../../packages/content/src/platform'

const root = fileURLToPath(new URL('../..', import.meta.url))
const roadmap = roadmapSchema.parse(JSON.parse(readFileSync(join(root, 'ROADMAP.json'), 'utf8')))

const expectedPhases = ['F0', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11']
const actualPhases = roadmap.phases.map((phase) => phase.id)

if (JSON.stringify(actualPhases) !== JSON.stringify(expectedPhases)) {
  throw new Error(`Fases inesperadas: ${actualPhases.join(', ')}`)
}
if (!roadmap.phases.some((phase) => phase.id === roadmap.currentPhase)) {
  throw new Error('currentPhase no existe')
}
if (PLATFORM.androidPackage !== 'com.factronics.hub') {
  throw new Error('Package Android incorrecto')
}
if (PLATFORM.androidMinSdk !== 30 || PLATFORM.androidTargetSdk !== 35) {
  throw new Error('SDK Android incorrecto')
}

const subphases = roadmap.phases.reduce((total, phase) => total + phase.subphases.length, 0)
console.log(`Esquemas: OK (${roadmap.phases.length} fases, ${subphases} subfases)`)
console.log(
  `Android: ${PLATFORM.androidPackage} · minSdk ${PLATFORM.androidMinSdk} · targetSdk ${PLATFORM.androidTargetSdk}`,
)
