import type { MessageKey } from '@factronics/i18n'

export interface ReleaseEntry {
  id: 'f0' | 'f1'
  version: string
  date: string
  status: 'released' | 'current'
  titleKey: MessageKey
  summaryKey: MessageKey
  notesPath: string
  tag: string
}

/**
 * Metadatos de release. Las fechas y versiones salen de docs/releases y
 * ROADMAP.json; el texto visible vive en i18n.
 */
export const RELEASES: readonly ReleaseEntry[] = [
  {
    id: 'f1',
    version: '0.2.0',
    date: '2026-11-26',
    status: 'released',
    titleKey: 'pages.news.f1Title',
    summaryKey: 'pages.news.f1Summary',
    notesPath: 'docs/releases/f1.md',
    tag: 'f1',
  },
  {
    id: 'f0',
    version: '0.1.0',
    date: '2026-11-26',
    status: 'released',
    titleKey: 'pages.news.f0Title',
    summaryKey: 'pages.news.f0Summary',
    notesPath: 'docs/releases/f0.md',
    tag: 'f0',
  },
]
