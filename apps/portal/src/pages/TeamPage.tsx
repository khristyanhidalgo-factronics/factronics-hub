import { useI18n } from '@factronics/i18n'
import { ButtonLink, CheckIcon, ExternalLinkIcon, UserIcon } from '@factronics/ui'
import { EmptyState } from '../components/EmptyState'
import { PageHero } from '../components/PageHero'
import { CONTACT_EMAIL } from '../lib/site'
import { usePageMeta } from '../lib/use-page-meta'

export function TeamPage() {
  const { t } = useI18n()
  usePageMeta('pages.team.title', 'pages.team.lead')

  return (
    <>
      <PageHero
        eyebrow={t('pages.team.eyebrow')}
        title={t('pages.team.title')}
        lead={t('pages.team.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.team') }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <EmptyState
              icon={<UserIcon size={26} />}
              badge={t('pages.team.pendingBadge')}
              title={t('pages.team.emptyTitle')}
              action={
                <ButtonLink
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    t('pages.team.mailSubject'),
                  )}`}
                  trailingIcon={<ExternalLinkIcon size={15} />}
                >
                  {t('pages.team.contactTitle')}
                </ButtonLink>
              }
            >
              <p>{t('pages.team.emptyBody')}</p>
              <p className="mt-3 text-xs">{t('pages.team.noPhotos')}</p>
            </EmptyState>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line bg-panel p-6">
                <h2 className="fh-display text-xl font-semibold text-content">
                  {t('pages.team.checklistTitle')}
                </h2>
                <ul className="mt-4 space-y-3">
                  {[
                    t('pages.team.checklistItem1'),
                    t('pages.team.checklistItem2'),
                    t('pages.team.checklistItem3'),
                    t('pages.team.checklistItem4'),
                    t('pages.team.checklistItem5'),
                  ].map((item) => (
                    <li key={item} className="flex gap-2 text-sm leading-6 text-muted">
                      <CheckIcon
                        size={15}
                        className="mt-1 shrink-0 text-signal-strong dark:text-signal"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-panel p-6">
                <h2 className="fh-display text-xl font-semibold text-content">
                  {t('pages.team.contactTitle')}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">{t('pages.team.contactBody')}</p>
                <a
                  className="fh-link-underline mt-4 inline-block text-sm font-semibold text-content"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
                <p className="mt-6 rounded-xl border border-line bg-raised p-4 text-xs leading-5 text-muted">
                  {t('pages.team.noPhotos')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
