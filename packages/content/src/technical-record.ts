import { z } from 'zod'
import { isoDateSchema, sourceRefSchema } from './source-ref'

export const technicalRecordKindSchema = z.enum(['part', 'fault', 'procedure'])

export const compatibilitySchema = z
  .object({
    model: z.string().min(1),
    notes: z.string().optional(),
  })
  .strict()

export const technicalRecordSchema = z
  .object({
    id: z.string().min(1),
    kind: technicalRecordKindSchema,
    model: z.string().min(1),
    partNumber: z.string().min(1).optional(),
    title: z.string().min(1),
    description: z.string().min(1),
    compatibility: z.array(compatibilitySchema),
    sourceRefs: z
      .array(sourceRefSchema)
      .min(1, 'Todo registro técnico requiere al menos una fuente'),
    status: z.enum(['pending', 'approved']),
    reviewedBy: z.string().min(1).optional(),
    reviewedAt: isoDateSchema.optional(),
    createdAt: isoDateSchema,
    updatedAt: isoDateSchema,
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.status === 'approved') {
      if (!value.reviewedBy || !value.reviewedAt) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Un registro aprobado requiere reviewedBy y reviewedAt',
          path: ['reviewedBy'],
        })
      }
      const hasApprovedSource = value.sourceRefs.some((source) => source.status === 'approved')
      if (!hasApprovedSource) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'Un registro aprobado requiere al menos una fuente aprobada',
          path: ['sourceRefs'],
        })
      }
    }
  })

export type TechnicalRecord = z.infer<typeof technicalRecordSchema>
