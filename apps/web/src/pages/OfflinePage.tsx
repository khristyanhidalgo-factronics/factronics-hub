import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { ArrowLeftIcon, Badge, RefreshIcon, WifiOffIcon } from '@factronics/ui'
import { useOnline } from '../lib/use-online'

export function OfflinePage() {
  const { t } = useI18n()
  const online = useOnline()

  return (
    <section className="mx-auto flex min-h-[55vh] max-w-xl flex-col items-center justify-center py-10 text-center">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-panel text-signal-strong dark:text-signal">
        <WifiOffIcon size={30} />
      </span>
      <Badge className="mt-5" tone={online ? 'success' : 'danger'}>
        {online ? t('pwa.onlineChip') : t('pwa.offlineChip')}
      </Badge>
      <h1 className="fh-display mt-4 text-4xl font-semibold">{t('pwa.offlineTitle')}</h1>
      <p className="mt-3 text-base leading-7 text-muted">{t('pwa.offlineLead')}</p>
      <div className="mt-7 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
        >
          <RefreshIcon size={17} />
          {t('pwa.offlineRetry')}
        </button>
        <Link
          to="/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold hover:bg-raised"
        >
          <ArrowLeftIcon size={16} />
          {t('pwa.offlineHome')}
        </Link>
      </div>
    </section>
  )
}
