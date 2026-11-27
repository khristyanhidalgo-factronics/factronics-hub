import { es } from './catalogs/es'
import { en } from './catalogs/en'

export type Language = 'es' | 'en'
export type MessageKey = keyof typeof es
export type Messages = Record<MessageKey, string>
export type TranslationVars = Record<string, string | number>
export type TranslateFn = (key: MessageKey, vars?: TranslationVars) => string

export const catalogs: Record<Language, Messages> = {
  es,
  en,
}

export function interpolate(template: string, vars: TranslationVars = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = vars[name]
    return value === undefined ? match : String(value)
  })
}

export function createTranslator(language: Language): TranslateFn {
  const messages = catalogs[language]
  return (key, vars) => interpolate(messages[key] ?? key, vars)
}

export { es, en }
