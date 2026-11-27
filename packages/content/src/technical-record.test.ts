import { describe, expect, it } from 'vitest'
import { sourceRefSchema } from './source-ref'
import { technicalRecordSchema } from './technical-record'

const baseSource = {
  id: 'SRC-001',
  kind: 'manual' as const,
  title: 'Manual de prueba',
  path: 'private/manual-demo.pdf',
  status: 'pending' as const,
}

const baseRecord = {
  id: 'REC-001',
  kind: 'part' as const,
  model: '1880C',
  partNumber: 'PENDIENTE-001',
  title: 'Registro de prueba',
  description: 'Descripción de prueba sin datos de fabricante.',
  compatibility: [{ model: '1880C' }],
  sourceRefs: [baseSource],
  status: 'pending' as const,
  createdAt: '2026-11-26',
  updatedAt: '2026-11-26',
}

describe('sourceRefSchema', () => {
  it('acepta una fuente pendiente con ruta local', () => {
    expect(sourceRefSchema.safeParse(baseSource).success).toBe(true)
  })

  it('rechaza una fuente aprobada sin revisor', () => {
    const result = sourceRefSchema.safeParse({ ...baseSource, status: 'approved' })
    expect(result.success).toBe(false)
  })

  it('rechaza checksums inválidos', () => {
    const result = sourceRefSchema.safeParse({ ...baseSource, checksumSha256: 'abc' })
    expect(result.success).toBe(false)
  })
})

describe('technicalRecordSchema', () => {
  it('rechaza un registro sin fuentes', () => {
    const result = technicalRecordSchema.safeParse({ ...baseRecord, sourceRefs: [] })
    expect(result.success).toBe(false)
  })

  it('rechaza un registro aprobado sin fuente aprobada', () => {
    const result = technicalRecordSchema.safeParse({
      ...baseRecord,
      status: 'approved',
      reviewedBy: 'Revisor',
      reviewedAt: '2026-11-26',
    })
    expect(result.success).toBe(false)
  })

  it('acepta un registro aprobado con fuente aprobada y revisor', () => {
    const result = technicalRecordSchema.safeParse({
      ...baseRecord,
      status: 'approved',
      reviewedBy: 'Revisor',
      reviewedAt: '2026-11-26',
      sourceRefs: [
        {
          ...baseSource,
          status: 'approved',
          reviewedBy: 'Revisor',
          reviewedAt: '2026-11-26',
        },
      ],
    })
    expect(result.success).toBe(true)
  })
})
