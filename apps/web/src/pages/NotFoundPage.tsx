import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { ArrowLeftIcon } from '@factronics/ui'

export function NotFoundPage() {
  const { t } = useI18n()

  return (
    <section className="flex min-h-[55vh] flex-col items-center justify-center py-10 text-center">
      <p className="fh-mono text-sm font-bold tracking-[0.3em] text-signal-strong dark:text-signal">
        404
      </p>
      <h1 className="fh-display mt-4 text-4xl font-semibold">{t('pwa.notFoundTitle')}</h1>
      <p className="mt-3 max-w-md text-base leading-7 text-muted">{t('pwa.notFoundLead')}</p>
      <Link
        to="/"
        className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
      >
        <ArrowLeftIcon size={16} />
        {t('common.backHome')}
      </Link>
    </section>
  )
}
