export { es, en } from './catalogs'
export {
  catalogs,
  createTranslator,
  interpolate,
  type Language,
  type MessageKey,
  type Messages,
  type TranslateFn,
  type TranslationVars,
} from './translator'
export { I18nProvider, LANGUAGE_STORAGE_KEY, useI18n } from './I18nProvider'
