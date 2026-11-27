export const PLATFORM = {
  portalName: 'Factronics Hub',
  pwaName: 'Factronics Hub Técnico',
  androidAppName: 'Factronics Academy VJ',
  simulatorName: 'Factronics 3D Labs',
  calculatorName: 'Factronics VJ Consumo',
  internalProjectName: 'Factronics VJ Hub',
  publicRepo: 'factronics-hub',
  privateRepo: 'factronics-vj-content',
  androidPackage: 'com.factronics.hub',
  androidMinSdk: 30,
  androidTargetSdk: 35,
  primaryLocale: 'es',
  locales: ['es', 'en'],
  initialModel: '1880C',
  nextModels: ['1240', '1280', '1580', '1580PLUS', '1580C'],
} as const

export type PlatformLocale = (typeof PLATFORM.locales)[number]
