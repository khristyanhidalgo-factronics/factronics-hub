import type { Language } from '@factronics/i18n'

/**
 * Las fechas de datos son ISO (YYYY-MM-DD). Se formatean en UTC para que el
 * día no cambie según la zona horaria del visitante.
 */
export function formatDate(iso: string, lang: Language): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return iso

  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  if (Number.isNaN(date.getTime())) return iso

  return new Intl.DateTimeFormat(lang === 'es' ? 'es-VE' : 'en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
