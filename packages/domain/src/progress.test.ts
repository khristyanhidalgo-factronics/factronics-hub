import { describe, expect, it } from 'vitest'
import { calculateRoadmapProgress } from './progress'

describe('calculateRoadmapProgress', () => {
  it('calcula el avance solo con subfases completadas', () => {
    const progress = calculateRoadmapProgress({
      phases: [
        {
          id: 'F0',
          subphases: [
            { id: 'F0.1', status: 'completada' },
            { id: 'F0.2', status: 'completada' },
            { id: 'F0.3', status: 'en_curso' },
            { id: 'F0.4', status: 'pendiente' },
          ],
        },
        {
          id: 'F1',
          subphases: [
            { id: 'F1.1', status: 'pendiente' },
            { id: 'F1.2', status: 'bloqueada' },
          ],
        },
      ],
    })

    expect(progress.completed).toBe(2)
    expect(progress.total).toBe(6)
    expect(progress.percent).toBe(33)
    expect(progress.byPhase.F0?.percent).toBe(50)
    expect(progress.byPhase.F1?.percent).toBe(0)
  })

  it('redondea el porcentaje global sin inventar decimales', () => {
    const progress = calculateRoadmapProgress({
      phases: [
        {
          id: 'F0',
          subphases: [
            { id: 'F0.1', status: 'completada' },
            { id: 'F0.2', status: 'completada' },
            { id: 'F0.3', status: 'pendiente' },
          ],
        },
      ],
    })
    expect(progress.percent).toBe(67)
  })

  it('devuelve cero cuando no hay subfases', () => {
    const progress = calculateRoadmapProgress({ phases: [] })
    expect(progress).toMatchObject({ completed: 0, total: 0, percent: 0 })
  })
})
