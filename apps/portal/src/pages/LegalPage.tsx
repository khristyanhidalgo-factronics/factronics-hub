import { useI18n, type MessageKey } from '@factronics/i18n'
import { Alert, Badge } from '@factronics/ui'
import { PageHero } from '../components/PageHero'
import { formatDate } from '../lib/format-date'
import { useRoadmap } from '../lib/roadmap'
import { CONTACT_EMAIL } from '../lib/site'
import { usePageMeta } from '../lib/use-page-meta'

const sections: ReadonlyArray<{ title: MessageKey; body: MessageKey }> = [
  { title: 'pages.legal.natureTitle', body: 'pages.legal.natureBody' },
  { title: 'pages.legal.ownerTitle', body: 'pages.legal.ownerBody' },
  { title: 'pages.legal.useTitle', body: 'pages.legal.useBody' },
  { title: 'pages.legal.ipTitle', body: 'pages.legal.ipBody' },
  { title: 'pages.legal.contentTitle', body: 'pages.legal.contentBody' },
  { title: 'pages.legal.certTitle', body: 'pages.legal.certBody' },
  { title: 'pages.legal.dataTitle', body: 'pages.legal.dataBody' },
  { title: 'pages.legal.privacyTitle', body: 'pages.legal.privacyBody' },
  { title: 'pages.legal.storageTitle', body: 'pages.legal.storageBody' },
  { title: 'pages.legal.thirdTitle', body: 'pages.legal.thirdBody' },
  { title: 'pages.legal.linksTitle', body: 'pages.legal.linksBody' },
  { title: 'pages.legal.changesTitle', body: 'pages.legal.changesBody' },
]

const pendingFields: ReadonlyArray<MessageKey> = [
  'pages.legal.pendingCompany',
  'pages.legal.pendingTaxId',
  'pages.legal.pendingAddress',
  'pages.legal.pendingRegistry',
  'pages.legal.pendingJurisdiction',
]

export function LegalPage() {
  const { t, lang } = useI18n()
  usePageMeta('pages.legal.title', 'pages.legal.lead')
  const { data: roadmap } = useRoadmap()

  return (
    <>
      <PageHero
        eyebrow={t('pages.legal.eyebrow')}
        title={t('pages.legal.title')}
        lead={t('pages.legal.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.legal') }]}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Alert tone="warning" title={t('pages.legal.draftTitle')}>
              {t('pages.legal.draftBody')}
            </Alert>

            <article className="mt-6 rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="signal">{t('common.draft')}</Badge>
                <Badge>
                  {t('pages.legal.metaVersion')} {roadmap.version}
                </Badge>
                <Badge>
                  {t('pages.legal.metaUpdated')}: {formatDate(roadmap.updatedAt, lang)}
                </Badge>
                <Badge>{t('common.pendingReview')}</Badge>
              </div>

              <section className="mt-8 rounded-xl border border-[#e0b562] bg-[#fff8e6] p-5 dark:border-[#5c4315] dark:bg-[#201706]">
                <h2 className="fh-display text-lg font-semibold text-[#4a3200] dark:text-[#f5dfb2]">
                  {t('pages.legal.pendingTitle')}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6b4a12] dark:text-[#e8c98a]">
                  {t('pages.legal.pendingBody')}
                </p>
                <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                  {pendingFields.map((field) => (
                    <div
                      key={field}
                      className="rounded-lg border border-[#e0b562] bg-[#fffdf5] p-3 dark:border-[#5c4315] dark:bg-[#171006]"
                    >
                      <dt className="text-xs font-bold uppercase tracking-wide text-[#7a4a00] dark:text-[#fbd38d]">
                        {t(field)}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#4a3200] dark:text-[#f5dfb2]">
                        {t('pages.legal.pendingValue')}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <div className="mt-8 space-y-8">
                {sections.map((section) => (
                  <section key={section.title}>
                    <h2 className="fh-display text-xl font-semibold text-content">
                      {t(section.title)}
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted">{t(section.body)}</p>
                  </section>
                ))}

                <section>
                  <h2 className="fh-display text-xl font-semibold text-content">
                    {t('pages.legal.contactTitle')}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    {t('pages.legal.contactBody')}{' '}
                    <a
                      className="fh-link-underline font-semibold text-content"
                      href={`mailto:${CONTACT_EMAIL}`}
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </section>
              </div>

              <p className="mt-8 border-t border-line pt-5 text-xs leading-5 text-muted">
                {t('pages.legal.reviewNote')}
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
