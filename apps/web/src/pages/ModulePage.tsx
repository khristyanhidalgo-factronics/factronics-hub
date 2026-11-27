import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { Alert, ArrowLeftIcon, Badge } from '@factronics/ui'
import { getModule, type ModuleKey } from '../lib/modules'

export function ModulePage({ moduleKey }: { moduleKey: ModuleKey }) {
  const { t } = useI18n()
  const module = getModule(moduleKey)
  const Icon = module.icon

  return (
    <>
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted hover:text-content"
      >
        <ArrowLeftIcon size={16} />
        {t('common.home')}
      </Link>

      <section className="mt-4 overflow-hidden rounded-2xl border border-line bg-panel">
        <div className="fh-hazard" aria-hidden="true" />
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
              <Icon size={24} />
            </span>
            <Badge tone="signal">{module.phase}</Badge>
            <Badge>{t('pwa.statusSoon')}</Badge>
          </div>
          <h1 className="fh-display mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
            {t(module.titleKey)}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-muted">
            {t(module.descriptionKey)}
          </p>
        </div>
      </section>

      <section className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-panel p-5">
          <h2 className="fh-display text-xl font-semibold">{t('common.inConstruction')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            {t('pwa.moduleBody', { phase: module.phase })}
          </p>
          <p className="fh-mono mt-4 text-[0.65rem] uppercase tracking-[0.14em] text-muted">
            {t('pwa.modulePhase', { phase: module.phase })}
          </p>
        </div>
        <Alert tone="info" title={t('pwa.technicalNote')}>
          {t('pwa.technicalNoteBody')}
        </Alert>
      </section>

      <Link
        to="/ajustes"
        className="mt-6 inline-flex min-h-11 items-center rounded-lg border border-line bg-panel px-4 text-sm font-semibold hover:bg-raised"
      >
        {t('common.settings')}
      </Link>
    </>
  )
}
