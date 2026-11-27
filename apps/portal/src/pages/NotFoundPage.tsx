import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { ArrowLeftIcon } from '@factronics/ui'

export function NotFoundPage() {
  const { t } = useI18n()

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-shell flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="fh-mono text-sm font-bold tracking-[0.3em] text-signal-strong dark:text-signal">
        404
      </p>
      <h1 className="fh-display mt-4 text-4xl font-semibold sm:text-5xl">
        {t('pages.notFound.title')}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">{t('pages.notFound.lead')}</p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
      >
        <ArrowLeftIcon size={16} />
        {t('common.backHome')}
      </Link>
    </section>
  )
}
