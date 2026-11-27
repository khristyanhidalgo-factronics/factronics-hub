import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import {
  Alert,
  ArrowRightIcon,
  Badge,
  Button,
  DownloadIcon,
  SectionHeading,
  ShieldIcon,
  WifiOffIcon,
} from '@factronics/ui'
import { isSupabaseConfigured } from '../lib/env'
import { MODULES } from '../lib/modules'
import { useOnline } from '../lib/use-online'

export function HomePage() {
  const { t } = useI18n()
  const online = useOnline()

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl border border-line bg-panel p-5 sm:p-7">
        <div
          className="fh-grid pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,165,36,0.16),transparent_45%)]"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="signal">F0</Badge>
            <Badge>{t('pwa.kicker')}</Badge>
            <Badge tone={online ? 'success' : 'danger'}>
              {online ? t('pwa.onlineChip') : t('pwa.offlineChip')}
            </Badge>
          </div>
          <h1 className="fh-display mt-5 max-w-2xl text-balance text-4xl font-semibold leading-[1.03] sm:text-5xl">
            {t('pwa.title')}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{t('pwa.lead')}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
            <span className="rounded-md border border-line bg-raised px-2 py-1">PWA</span>
            <span className="rounded-md border border-line bg-raised px-2 py-1">ES / EN</span>
            <span className="rounded-md border border-line bg-raised px-2 py-1">Offline shell</span>
          </div>
        </div>
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
        <section className="overflow-hidden rounded-2xl border border-line bg-panel">
          <div className="fh-hazard" aria-hidden="true" />
          <div className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="fh-mono text-[0.65rem] font-bold uppercase tracking-technical text-muted">
                  {t('common.license')}
                </p>
                <h2 className="fh-display mt-1 text-2xl font-semibold">{t('pwa.licenseTitle')}</h2>
              </div>
              <Badge>F2</Badge>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.licenseLead')}</p>

            <div
              className="mt-4 grid grid-cols-6 gap-2"
              aria-hidden="true"
              title={t('pwa.licenseDemo')}
            >
              {Array.from({ length: 6 }, (_, index) => (
                <span
                  key={index}
                  className="flex h-12 items-center justify-center rounded-lg border border-line bg-raised font-mono text-lg text-muted"
                >
                  •
                </span>
              ))}
            </div>
            <p className="sr-only">{t('pwa.licenseDemo')}</p>

            <p className="mt-3 text-xs leading-5 text-muted">{t('pwa.licenseHint')}</p>
            <Button
              className="mt-4 w-full"
              disabled
              leadingIcon={<ShieldIcon size={17} />}
              aria-describedby="license-hint"
            >
              {t('pwa.licenseCta')}
            </Button>
            <span id="license-hint" className="sr-only">
              {t('pwa.licenseHint')}
            </span>
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-line bg-panel p-5">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
            <WifiOffIcon size={21} />
          </span>
          <h2 className="fh-display mt-4 text-2xl font-semibold">{t('pwa.offlineTitle')}</h2>
          <p className="mt-2 flex-1 text-sm leading-6 text-muted">{t('pwa.offlineLead')}</p>
          <Link
            to="/offline"
            className="fh-link-underline mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold"
          >
            {t('pwa.offlineTitle')}
            <ArrowRightIcon size={15} />
          </Link>
        </section>
      </div>

      {isSupabaseConfigured ? null : (
        <Alert className="mt-4" tone="warning" title={t('common.demoMode')}>
          {t('common.demoModeDetail')}
        </Alert>
      )}

      <section className="mt-8">
        <SectionHeading eyebrow="F0" title={t('pwa.modulesTitle')} lead={t('pwa.modulesLead')} />
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {MODULES.map((module) => {
            const Icon = module.icon
            return (
              <Link
                key={module.key}
                to={module.to}
                className="group flex flex-col rounded-2xl border border-line bg-panel p-4 transition-colors hover:border-[#c9a35a] dark:hover:border-[#6b5424]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
                    <Icon size={20} />
                  </span>
                  <Badge>{module.phase}</Badge>
                </div>
                <h3 className="mt-4 text-base font-bold">{t(module.titleKey)}</h3>
                <p className="mt-1 flex-1 text-sm leading-6 text-muted">
                  {t(module.descriptionKey)}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-muted group-hover:text-content">
                  {t('pwa.statusSoon')}
                  <ArrowRightIcon size={13} />
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Alert tone="info" title={t('pwa.technicalNote')}>
          {t('pwa.technicalNoteBody')}
        </Alert>
        <section className="rounded-2xl border border-line bg-panel p-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
            <DownloadIcon size={19} />
          </span>
          <h2 className="fh-display mt-3 text-xl font-semibold">{t('pwa.installTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.installLead')}</p>
        </section>
      </div>

      <p className="mt-8 text-center text-xs text-muted">{t('pwa.footer')}</p>
    </>
  )
}
