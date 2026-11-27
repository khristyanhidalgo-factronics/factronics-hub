import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import { calculateRoadmapProgress } from '../../packages/domain/src/progress'
import {
  roadmapSchema,
  type RoadmapPhase,
  type RoadmapStatus,
} from '../../packages/content/src/roadmap'

const root = fileURLToPath(new URL('../..', import.meta.url))
const roadmapPath = join(root, 'ROADMAP.json')
const checkOnly = process.argv.includes('--check')

const roadmap = roadmapSchema.parse(JSON.parse(readFileSync(roadmapPath, 'utf8')))
const progress = calculateRoadmapProgress(roadmap)

const STATUS_LABEL: Record<RoadmapStatus, string> = {
  pendiente: 'Pendiente',
  en_curso: 'En curso',
  completada: 'Completada',
  bloqueada: 'Bloqueada',
}

const PHASE_STATUS_ORDER: RoadmapStatus[] = ['completada', 'en_curso', 'bloqueada', 'pendiente']

function list(items: string[]): string {
  return items.map((item) => `- ${item}`).join('\n')
}

function phaseMarkdown(phase: RoadmapPhase, level: '##' | '###' = '##'): string {
  const sub = level === '##' ? '###' : '####'
  const subsub = level === '##' ? '####' : '#####'
  const phaseProgress = progress.byPhase[phase.id]
  const lines: string[] = []

  lines.push(`${level} ${phase.id} — ${phase.title}`)
  lines.push('')
  lines.push(`**Estado:** ${STATUS_LABEL[phase.status]}  `)
  lines.push(
    `**Avance:** ${phaseProgress?.completed ?? 0}/${phaseProgress?.total ?? 0} subfases (${phaseProgress?.percent ?? 0}%)  `,
  )
  lines.push(`**Inicio:** ${phase.startedAt ?? '—'}  `)
  lines.push(`**Cierre:** ${phase.completedAt ?? '—'}  `)
  lines.push(
    `**Dependencias:** ${phase.dependencies.length > 0 ? phase.dependencies.join(', ') : '—'}`,
  )
  lines.push('')
  lines.push(`**Objetivo:** ${phase.objective}`)
  lines.push('')
  lines.push(`${sub} Entregables`)
  lines.push('')
  lines.push(list(phase.deliverables))
  lines.push('')
  lines.push(`${sub} Criterios de aceptación`)
  lines.push('')
  lines.push(list(phase.acceptanceCriteria))
  lines.push('')
  lines.push(`${sub} Subfases`)
  lines.push('')

  for (const subphase of phase.subphases) {
    lines.push(`${subsub} ${subphase.id} — ${subphase.title}`)
    lines.push('')
    lines.push(`- Estado: **${STATUS_LABEL[subphase.status]}**`)
    lines.push('- Criterios:')
    for (const criterion of subphase.acceptanceCriteria) {
      lines.push(`  - ${criterion}`)
    }
    lines.push(
      `- Evidencia: ${
        subphase.evidence.length > 0 ? subphase.evidence.join(', ') : 'Pendiente de evidencia.'
      }`,
    )
    if (subphase.notes) lines.push(`- Nota: ${subphase.notes}`)
    lines.push('')
  }

  lines.push(`${sub} Riesgos`)
  lines.push('')
  if (phase.risks.length === 0) {
    lines.push('- Sin riesgos registrados.')
  } else {
    for (const risk of phase.risks) {
      lines.push(`- **${risk.id}** ${risk.description} — Mitigación: ${risk.mitigation}`)
    }
  }
  lines.push('')
  lines.push(`${sub} Evidencia de fase`)
  lines.push('')
  lines.push(phase.evidence.length > 0 ? list(phase.evidence) : '- Pendiente de evidencia.')
  lines.push('')

  return lines.join('\n')
}

function buildRoadmapMarkdown(): string {
  const current = roadmap.phases.find((phase) => phase.id === roadmap.currentPhase)
  const lines: string[] = []

  lines.push('# Factronics Hub — Roadmap maestro')
  lines.push('')
  lines.push('> Documento generado desde `ROADMAP.json`. **No editar a mano.**')
  lines.push('> Regenerar con `npm run roadmap:render`.')
  lines.push('')
  lines.push(`- Proyecto: **${roadmap.project}**`)
  lines.push(`- Versión: **${roadmap.version}**`)
  lines.push(`- Actualizado: **${roadmap.updatedAt}**`)
  lines.push(`- Fase actual: **${roadmap.currentPhase}${current ? ` — ${current.title}` : ''}**`)
  lines.push(
    `- Avance: **${progress.completed}/${progress.total} subfases (${progress.percent}%)**`,
  )
  lines.push('')
  lines.push(
    'El progreso se calcula contando subfases con estado `completada`. No existe un porcentaje editable a mano.',
  )
  lines.push('')
  lines.push('## Resumen')
  lines.push('')

  const sorted = [...roadmap.phases].sort(
    (a, b) =>
      PHASE_STATUS_ORDER.indexOf(a.status) - PHASE_STATUS_ORDER.indexOf(b.status) ||
      Number(a.id.slice(1)) - Number(b.id.slice(1)),
  )
  for (const phase of sorted) {
    const phaseProgress = progress.byPhase[phase.id]
    lines.push(
      `- **${phase.id} — ${phase.title}** · ${STATUS_LABEL[phase.status]} · ${phaseProgress?.completed ?? 0}/${phaseProgress?.total ?? 0} subfases (${phaseProgress?.percent ?? 0}%)`,
    )
  }

  lines.push('')
  lines.push('## Fases')
  lines.push('')
  for (const phase of roadmap.phases) {
    lines.push(phaseMarkdown(phase, '##'))
  }

  return `${lines.join('\n').trim()}\n`
}

function buildPhaseMarkdown(phase: RoadmapPhase): string {
  return `# ${phase.id} — ${phase.title}

> Documento generado desde \`ROADMAP.json\`. **No editar a mano.**
> Regenerar con \`npm run roadmap:render\`.

[← Volver al roadmap](../../ROADMAP.md)

${phaseMarkdown(phase, '##')}`
}

const outputs = new Map<string, string>()
outputs.set(join(root, 'ROADMAP.md'), buildRoadmapMarkdown())
for (const phase of roadmap.phases) {
  outputs.set(join(root, 'docs', 'roadmap', `${phase.id}.md`), buildPhaseMarkdown(phase))
}

let changed = 0
for (const [path, content] of outputs) {
  if (checkOnly) {
    const current = existsSync(path) ? readFileSync(path, 'utf8') : ''
    if (current !== content) {
      console.error(`Desactualizado: ${relative(root, path).replace(/\\/g, '/')}`)
      changed += 1
    }
  } else {
    mkdirSync(dirname(path), { recursive: true })
    writeFileSync(path, content, 'utf8')
    console.log(`Generado: ${relative(root, path).replace(/\\/g, '/')}`)
  }
}

if (checkOnly) {
  if (changed > 0) {
    console.error(
      `Roadmap: ${changed} archivo(s) desactualizado(s). Ejecuta npm run roadmap:render.`,
    )
    process.exit(1)
  }
  console.log(`Roadmap: OK (${outputs.size} archivos al día)`)
}
