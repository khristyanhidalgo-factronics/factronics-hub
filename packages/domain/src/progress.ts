export type RoadmapStatus = 'pendiente' | 'en_curso' | 'completada' | 'bloqueada'

export interface ProgressPhaseInput {
  id: string
  subphases: ReadonlyArray<{ id: string; status: RoadmapStatus }>
}

export interface ProgressInput {
  phases: ReadonlyArray<ProgressPhaseInput>
}

export interface PhaseProgress {
  phaseId: string
  completed: number
  total: number
  percent: number
}

export interface RoadmapProgress {
  completed: number
  total: number
  percent: number
  byPhase: Readonly<Record<string, PhaseProgress>>
}

function percentOf(completed: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((completed / total) * 100)
}

/**
 * El progreso se deriva exclusivamente del estado de las subfases.
 * No existe un porcentaje editable a mano en ROADMAP.json.
 */
export function calculateRoadmapProgress(input: ProgressInput): RoadmapProgress {
  const byPhase: Record<string, PhaseProgress> = {}
  let completed = 0
  let total = 0

  for (const phase of input.phases) {
    const phaseCompleted = phase.subphases.filter((sub) => sub.status === 'completada').length
    const phaseTotal = phase.subphases.length
    completed += phaseCompleted
    total += phaseTotal
    byPhase[phase.id] = {
      phaseId: phase.id,
      completed: phaseCompleted,
      total: phaseTotal,
      percent: percentOf(phaseCompleted, phaseTotal),
    }
  }

  return {
    completed,
    total,
    percent: percentOf(completed, total),
    byPhase,
  }
}
