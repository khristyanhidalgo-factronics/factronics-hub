import { z } from 'zod'

export const sourceKindSchema = z.enum([
  'manual',
  'bulletin',
  'ipb',
  'schematic',
  'calculator',
  'cad',
  'photo',
  'other',
])

export const reviewStatusSchema = z.enum(['pending', 'approved', 'rejected'])

export const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe usar el formato YYYY-MM-DD')

/**
 * Toda pieza de contenido técnico debe poder rastrearse hasta una fuente local
 * revisada. `path` es una ruta relativa al repo privado; nunca se publica en el
 * repo público ni se expone en la PWA.
 */
export const sourceRefSchema = z
  .object({
    id: z.string().min(1),
    kind: sourceKindSchema,
    title: z.string().min(1),
    path: z.string().min(1),
    checksumSha256: z
      .string()
      .regex(/^[a-f0-9]{64}$/, 'checksumSha256 debe ser un SHA-256 hexadecimal en minúsculas')
      .optional(),
    revision: z.string().min(1).optional(),
    issuedAt: isoDateSchema.optional(),
    reviewedBy: z.string().min(1).optional(),
    reviewedAt: isoDateSchema.optional(),
    status: reviewStatusSchema,
    notes: z.string().optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.status === 'approved' && (!value.reviewedBy || !value.reviewedAt)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Una fuente aprobada requiere reviewedBy y reviewedAt',
        path: ['reviewedBy'],
      })
    }
  })

export type SourceRef = z.infer<typeof sourceRefSchema>
