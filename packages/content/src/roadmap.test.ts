import { describe, expect, it } from 'vitest'
import roadmapJson from '../../../ROADMAP.json'
import { roadmapSchema } from './roadmap'

const roadmap = roadmapSchema.parse(roadmapJson)

describe('ROADMAP.json', () => {
  it('valida el esquema completo', () => {
    expect(roadmap.project).toBe('Factronics Hub')
  })

  it('contiene las doce fases F0 a F11 sin duplicados', () => {
    const ids = roadmap.phases.map((phase) => phase.id)
    expect(ids).toEqual(['F0', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11'])
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('tiene entre 3 y 6 subfases por fase y todas con criterios', () => {
    for (const phase of roadmap.phases) {
      expect(phase.subphases.length).toBeGreaterThanOrEqual(3)
      expect(phase.subphases.length).toBeLessThanOrEqual(6)
      for (const subphase of phase.subphases) {
        expect(subphase.acceptanceCriteria.length).toBeGreaterThan(0)
      }
    }
  })

  it('no contiene porcentajes escritos a mano', () => {
    const serialized = JSON.stringify(roadmap)
    expect(serialized).not.toMatch(/"percent"\s*:/)
    expect(serialized).not.toMatch(/"progress"\s*:/)
  })
})
