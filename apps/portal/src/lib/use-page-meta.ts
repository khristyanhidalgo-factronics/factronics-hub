import { useEffect } from 'react'
import { useI18n, type MessageKey } from '@factronics/i18n'

function applyMeta(title: string, description?: string) {
  document.title = title
  if (description) {
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }
}

export function usePageMeta(titleKey: MessageKey, descriptionKey?: MessageKey): void {
  const { t } = useI18n()

  useEffect(() => {
    const title = `${t(titleKey)} · ${t('common.appName')}`
    applyMeta(title, descriptionKey ? t(descriptionKey) : undefined)
  }, [t, titleKey, descriptionKey])
}

export function useRawPageMeta(title: string): void {
  const { t } = useI18n()

  useEffect(() => {
    applyMeta(`${title} · ${t('common.appName')}`)
  }, [t, title])
}
