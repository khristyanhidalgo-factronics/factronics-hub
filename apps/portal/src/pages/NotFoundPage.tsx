import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { ArrowLeftIcon, ArrowRightIcon } from '@factronics/ui'
import { usePageMeta } from '../lib/use-page-meta'

export function NotFoundPage() {
  const { t } = useI18n()
  usePageMeta('pages.notFound.title', 'pages.notFound.lead')

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-shell flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="fh-mono text-sm font-bold tracking-[0.3em] text-signal-strong dark:text-signal">
        404
      </p>
      <h1 className="fh-display mt-4 text-4xl font-semibold sm:text-5xl">
        {t('pages.notFound.title')}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">{t('pages.notFound.lead')}</p>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted">{t('pages.notFound.help')}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
        >
          <ArrowLeftIcon size={16} />
          {t('common.backHome')}
        </Link>
        <Link
          to="/roadmap"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
        >
          {t('pages.notFound.roadmapCta')}
          <ArrowRightIcon size={15} />
        </Link>
        <Link
          to="/ecosistema"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
        >
          {t('pages.notFound.ecosystemCta')}
        </Link>
      </div>
    </section>
  )
}
