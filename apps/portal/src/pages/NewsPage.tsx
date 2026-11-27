import { useI18n } from '@factronics/i18n'
import { Badge, ClockIcon, ExternalLinkIcon, NewspaperIcon } from '@factronics/ui'
import { PageHero } from '../components/PageHero'
import { RELEASES } from '../content/releases'
import { formatDate } from '../lib/format-date'
import { CHANGELOG_URL, releaseTagUrl, repoBlobUrl } from '../lib/site'
import { usePageMeta } from '../lib/use-page-meta'

export function NewsPage() {
  const { t, lang } = useI18n()
  usePageMeta('pages.news.title', 'pages.news.lead')

  return (
    <>
      <PageHero
        eyebrow={t('pages.news.eyebrow')}
        title={t('pages.news.title')}
        lead={t('pages.news.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.news') }]}
      >
        <a
          href={CHANGELOG_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
        >
          {t('pages.news.changelogLink')}
          <ExternalLinkIcon size={15} />
        </a>
      </PageHero>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
            {t('pages.news.releasesTitle')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {t('pages.news.releasesLead')}
          </p>

          <div className="mt-8 space-y-4">
            {RELEASES.map((release) => (
              <article
                key={release.id}
                className="overflow-hidden rounded-2xl border border-line bg-panel"
              >
                <div className="grid gap-6 p-6 lg:grid-cols-[1fr_auto] lg:items-start lg:p-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="signal">
                        {t('common.version')} {release.version}
                      </Badge>
                      <Badge>
                        {release.status === 'released'
                          ? t('pages.news.statusReleased')
                          : t('pages.news.statusCurrent')}
                      </Badge>
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                        <ClockIcon size={13} />
                        <time dateTime={release.date}>{formatDate(release.date, lang)}</time>
                      </span>
                    </div>
                    <h3 className="fh-display mt-4 text-2xl font-semibold text-content">
                      {t(release.titleKey)}
                    </h3>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
                      {t(release.summaryKey)}
                    </p>
                  </div>
                  <NewspaperIcon
                    size={34}
                    className="hidden text-signal-strong dark:text-signal lg:block"
                  />
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line bg-raised px-6 py-4 text-sm lg:px-8">
                  <a
                    href={repoBlobUrl(release.notesPath)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-content hover:text-signal-strong dark:hover:text-signal"
                  >
                    {t('pages.news.releaseNotesLink')}
                    <ExternalLinkIcon size={14} />
                  </a>
                  <a
                    href={CHANGELOG_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-content"
                  >
                    {t('pages.news.changelogLink')}
                    <ExternalLinkIcon size={14} />
                  </a>
                  <a
                    href={releaseTagUrl(release.tag)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-content"
                  >
                    {t('pages.news.tagLink')} · {release.tag}
                    <ExternalLinkIcon size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="fh-display text-xl font-semibold text-content">
                {t('pages.news.howTitle')}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">{t('pages.news.howBody')}</p>
            </div>
            <div className="rounded-2xl border border-line bg-panel p-6">
              <p className="text-sm leading-6 text-muted">{t('pages.news.externalNote')}</p>
              <a
                href={CHANGELOG_URL}
                target="_blank"
                rel="noreferrer"
                className="fh-link-underline mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-content"
              >
                {t('pages.news.changelogLink')}
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
