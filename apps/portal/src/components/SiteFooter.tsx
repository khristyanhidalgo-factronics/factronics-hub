import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { Badge, BrandMark, ExternalLinkIcon } from '@factronics/ui'
import { isSupabaseConfigured } from '../lib/env'
import { getPlatformUrl } from '../lib/platform-url'

export function SiteFooter() {
  const { t } = useI18n()
  const platformUrl = getPlatformUrl()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-panel">
      <div className="fh-hazard" aria-hidden="true" />
      <div className="mx-auto grid max-w-shell gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark size={42} />
            <div>
              <p className="fh-display text-lg font-bold leading-tight">
                FACTRONICS <span className="text-signal-strong dark:text-signal">HUB</span>
              </p>
              <p className="text-xs text-muted">{t('portal.footerTagline')}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-muted">{t('common.footerNote')}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="signal">{t('portal.releaseLabel')}</Badge>
            <Badge>{t('common.version')} 0.1.0</Badge>
            {isSupabaseConfigured ? null : (
              <Badge title={t('common.demoModeDetail')}>{t('common.demoMode')}</Badge>
            )}
          </div>
        </div>

        <nav aria-label={t('common.mainNav')}>
          <p className="fh-mono text-[0.68rem] uppercase tracking-technical text-muted">
            {t('common.roadmap')}
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link className="fh-link-underline" to="/">
                {t('nav.home')}
              </Link>
            </li>
            <li>
              <Link className="fh-link-underline" to="/roadmap">
                {t('nav.roadmap')}
              </Link>
            </li>
            <li>
              <Link className="fh-link-underline" to="/legal">
                {t('common.legal')}
              </Link>
            </li>
            <li>
              <a
                className="fh-link-underline inline-flex items-center gap-1.5"
                href={platformUrl}
                target="_blank"
                rel="noreferrer"
              >
                {t('nav.platform')}
                <ExternalLinkIcon size={13} />
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="fh-mono text-[0.68rem] uppercase tracking-technical text-muted">
            {t('common.contact')}
          </p>
          <a
            className="fh-link-underline mt-4 inline-block text-sm"
            href="mailto:khristyan.hidalgo@factronics.com.ve"
          >
            khristyan.hidalgo@factronics.com.ve
          </a>
          <p className="mt-4 text-xs leading-5 text-muted">
            Factronics Venezuela · {year}
            <br />
            {t('common.distributor')}
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-shell flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{t('portal.disclaimerTitle')}: Factronics Academy · no Videojet oficial.</p>
          <p>{t('portal.footerTagline')}</p>
        </div>
      </div>
    </footer>
  )
}
