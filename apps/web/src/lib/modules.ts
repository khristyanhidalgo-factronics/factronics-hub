import type { ComponentType } from 'react'
import type { IconProps } from '@factronics/ui'
import {
  AcademicCapIcon,
  BookIcon,
  CalculatorIcon,
  CubeIcon,
  PackageIcon,
  UserIcon,
} from '@factronics/ui'
import type { MessageKey } from '@factronics/i18n'

export type ModuleKey = 'calculator' | 'parts' | 'academy' | 'library' | 'labs' | 'profile'

export interface ModuleDefinition {
  key: ModuleKey
  to: string
  titleKey: MessageKey
  descriptionKey: MessageKey
  phase: string
  icon: ComponentType<IconProps>
}

export const MODULES: ModuleDefinition[] = [
  {
    key: 'calculator',
    to: '/calculadora',
    titleKey: 'common.calculatorName',
    descriptionKey: 'pwa.moduleCalculatorDesc',
    phase: 'F3',
    icon: CalculatorIcon,
  },
  {
    key: 'parts',
    to: '/partes',
    titleKey: 'pwa.modulePartsTitle',
    descriptionKey: 'pwa.modulePartsDesc',
    phase: 'F4',
    icon: PackageIcon,
  },
  {
    key: 'labs',
    to: '/labs',
    titleKey: 'common.labsName',
    descriptionKey: 'pwa.moduleLabsDesc',
    phase: 'F5',
    icon: CubeIcon,
  },
  {
    key: 'academy',
    to: '/academia',
    titleKey: 'common.academyName',
    descriptionKey: 'pwa.moduleAcademyDesc',
    phase: 'F6',
    icon: AcademicCapIcon,
  },
  {
    key: 'library',
    to: '/biblioteca',
    titleKey: 'pwa.moduleLibraryTitle',
    descriptionKey: 'pwa.moduleLibraryDesc',
    phase: 'F7',
    icon: BookIcon,
  },
  {
    key: 'profile',
    to: '/perfil',
    titleKey: 'pwa.moduleProfileTitle',
    descriptionKey: 'pwa.moduleProfileDesc',
    phase: 'F8',
    icon: UserIcon,
  },
]

export function getModule(key: ModuleKey): ModuleDefinition {
  const found = MODULES.find((module) => module.key === key)
  if (!found) throw new Error(`Módulo desconocido: ${key}`)
  return found
}
