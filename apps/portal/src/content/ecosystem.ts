import type { MessageKey } from '@factronics/i18n'

export type EcosystemIcon = 'calculator' | 'package' | 'cube' | 'academy' | 'book' | 'user'

export interface EcosystemModule {
  id: string
  phaseId: string
  nameKey: MessageKey
  summaryKey: MessageKey
  icon: EcosystemIcon
  /** La fase y el alcance viven en ROADMAP.json; no se duplican aquí. */
  sourceRef: string
}

export const ECOSYSTEM_MODULES: readonly EcosystemModule[] = [
  {
    id: 'calculator',
    phaseId: 'F3',
    nameKey: 'common.calculatorName',
    summaryKey: 'portal.moduleCalculator',
    icon: 'calculator',
    sourceRef: 'ROADMAP.json#F3',
  },
  {
    id: 'parts',
    phaseId: 'F4',
    nameKey: 'portal.partsTitle',
    summaryKey: 'portal.moduleParts',
    icon: 'package',
    sourceRef: 'ROADMAP.json#F4',
  },
  {
    id: 'labs',
    phaseId: 'F5',
    nameKey: 'common.labsName',
    summaryKey: 'portal.moduleLabs',
    icon: 'cube',
    sourceRef: 'ROADMAP.json#F5',
  },
  {
    id: 'academy',
    phaseId: 'F6',
    nameKey: 'common.academyName',
    summaryKey: 'portal.moduleAcademy',
    icon: 'academy',
    sourceRef: 'ROADMAP.json#F6',
  },
  {
    id: 'library',
    phaseId: 'F7',
    nameKey: 'portal.libraryTitle',
    summaryKey: 'portal.moduleLibrary',
    icon: 'book',
    sourceRef: 'ROADMAP.json#F7',
  },
  {
    id: 'profile',
    phaseId: 'F8',
    nameKey: 'portal.profileTitle',
    summaryKey: 'portal.moduleProfile',
    icon: 'user',
    sourceRef: 'ROADMAP.json#F8',
  },
]
