import { z } from 'zod'
import { isoDateSchema } from './source-ref'

export const roadmapStatusSchema = z.enum(['pendiente', 'en_curso', 'completada', 'bloqueada'])

export const roadmapRiskSchema = z
  .object({
    id: z.string().min(1),
    description: z.string().min(1),
    mitigation: z.string().min(1),
    status: z.enum(['open', 'mitigated', 'accepted']),
  })
  .strict()

export const roadmapSubphaseSchema = z
  .object({
    id: z.string().regex(/^F\d{1,2}\.\d{1,2}$/),
    title: z.string().min(1),
    status: roadmapStatusSchema,
    acceptanceCriteria: z.array(z.string().min(1)).min(1),
    evidence: z.array(z.string().min(1)),
    notes: z.string().optional(),
  })
  .strict()

export const roadmapPhaseSchema = z
  .object({
    id: z.string().regex(/^F\d{1,2}$/),
    title: z.string().min(1),
    status: roadmapStatusSchema,
    objective: z.string().min(1),
    dependencies: z.array(z.string().min(1)),
    risks: z.array(roadmapRiskSchema),
    deliverables: z.array(z.string().min(1)).min(1),
    acceptanceCriteria: z.array(z.string().min(1)).min(1),
    evidence: z.array(z.string().min(1)),
    startedAt: isoDateSchema.nullable(),
    completedAt: isoDateSchema.nullable(),
    subphases: z.array(roadmapSubphaseSchema).min(3).max(6),
  })
  .strict()

export const roadmapSchema = z
  .object({
    schemaVersion: z.string().regex(/^\d+\.\d+\.\d+$/),
    project: z.string().min(1),
    version: z.string().min(1),
    updatedAt: isoDateSchema,
    currentPhase: z.string().regex(/^F\d{1,2}$/),
    statusLegend: z.record(roadmapStatusSchema, z.string().min(1)),
    phases: z.array(roadmapPhaseSchema).min(1),
  })
  .strict()
  .superRefine((roadmap, ctx) => {
    const phaseIds = new Set<string>()
    const subphaseIds = new Set<string>()

    for (const phase of roadmap.phases) {
      if (phaseIds.has(phase.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Fase duplicada: ${phase.id}`,
          path: ['phases'],
        })
      }
      phaseIds.add(phase.id)

      if (phase.status === 'completada' && !phase.completedAt) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `La fase completada ${phase.id} requiere completedAt`,
          path: ['phases'],
        })
      }
      if (phase.status === 'en_curso' && !phase.startedAt) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `La fase en curso ${phase.id} requiere startedAt`,
          path: ['phases'],
        })
      }

      for (const subphase of phase.subphases) {
        if (subphaseIds.has(subphase.id)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `Subfase duplicada: ${subphase.id}`,
            path: ['phases'],
          })
        }
        subphaseIds.add(subphase.id)

        if (!subphase.id.startsWith(`${phase.id}.`)) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: `La subfase ${subphase.id} no pertenece a ${phase.id}`,
            path: ['phases'],
          })
        }
      }
    }

    if (!phaseIds.has(roadmap.currentPhase)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'currentPhase debe existir en phases',
        path: ['currentPhase'],
      })
    }
  })

export type RoadmapStatus = z.infer<typeof roadmapStatusSchema>
export type RoadmapRisk = z.infer<typeof roadmapRiskSchema>
export type RoadmapSubphase = z.infer<typeof roadmapSubphaseSchema>
export type RoadmapPhase = z.infer<typeof roadmapPhaseSchema>
export type Roadmap = z.infer<typeof roadmapSchema>
