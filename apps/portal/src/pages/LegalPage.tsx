import { useI18n, type MessageKey } from '@factronics/i18n'
import { Alert, Badge, SectionHeading } from '@factronics/ui'

const sections: Array<{ title: MessageKey; body: MessageKey }> = [
  { title: 'pages.legal.ownerTitle', body: 'pages.legal.ownerBody' },
  { title: 'pages.legal.certTitle', body: 'pages.legal.certBody' },
  { title: 'pages.legal.dataTitle', body: 'pages.legal.dataBody' },
  { title: 'pages.legal.privacyTitle', body: 'pages.legal.privacyBody' },
  { title: 'pages.legal.thirdTitle', body: 'pages.legal.thirdBody' },
]

export function LegalPage() {
  const { t } = useI18n()

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="fh-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-shell px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="LEGAL"
            title={t('pages.legal.title')}
            lead={t('pages.legal.lead')}
          />
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <Alert tone="warning" title={t('common.pending')}>
              {t('pages.legal.lead')}
            </Alert>

            <article className="fh-panel mt-6 rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="signal">F0</Badge>
                <Badge>{t('common.version')} 0.1.0</Badge>
                <Badge>{t('common.updated')}: 2026-11-26</Badge>
              </div>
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
                      href="mailto:khristyan.hidalgo@factronics.com.ve"
                    >
                      khristyan.hidalgo@factronics.com.ve
                    </a>
                  </p>
                </section>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
