import type { RoadmapStatus } from '@factronics/content'
import type { TranslateFn } from '@factronics/i18n'

const keys: Record<
  RoadmapStatus,
  'common.pending' | 'common.inProgress' | 'common.completed' | 'common.blocked'
> = {
  pendiente: 'common.pending',
  en_curso: 'common.inProgress',
  completada: 'common.completed',
  bloqueada: 'common.blocked',
}

export function statusLabel(status: RoadmapStatus, t: TranslateFn): string {
  return t(keys[status])
}
