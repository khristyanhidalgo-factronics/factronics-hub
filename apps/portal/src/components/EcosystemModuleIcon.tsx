import type { ComponentType } from 'react'
import {
  AcademicCapIcon,
  BookIcon,
  CalculatorIcon,
  CubeIcon,
  PackageIcon,
  UserIcon,
} from '@factronics/ui'
import type { EcosystemIcon } from '../content/ecosystem'

const icons: Record<EcosystemIcon, ComponentType<{ size?: number }>> = {
  calculator: CalculatorIcon,
  package: PackageIcon,
  cube: CubeIcon,
  academy: AcademicCapIcon,
  book: BookIcon,
  user: UserIcon,
}

export function EcosystemModuleIcon({ icon, size = 22 }: { icon: EcosystemIcon; size?: number }) {
  const Icon = icons[icon]
  return <Icon size={size} />
}
