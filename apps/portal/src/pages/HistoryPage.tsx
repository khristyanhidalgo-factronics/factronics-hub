import { useI18n } from '@factronics/i18n'
import { CheckIcon, ClockIcon, ShieldIcon, StatusPill, UserIcon } from '@factronics/ui'
import { PageHero } from '../components/PageHero'
import { formatDate } from '../lib/format-date'
import { useRoadmap } from '../lib/roadmap'
import { statusLabel } from '../lib/status'
import { usePageMeta } from '../lib/use-page-meta'

export function HistoryPage() {
  const { t, lang } = useI18n()
  usePageMeta('pages.history.title', 'pages.history.lead')
  const { data: roadmap } = useRoadmap()

  const milestones = roadmap.phases.filter(
    (phase) => phase.status === 'completada' || phase.status === 'en_curso',
  )
  const nextPhase = roadmap.phases.find((phase) => phase.status === 'pendiente')

  return (
    <>
      <PageHero
        eyebrow={t('pages.history.eyebrow')}
        title={t('pages.history.title')}
        lead={t('pages.history.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.history') }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
            {t('pages.history.originTitle')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {t('pages.history.originLead')}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-line bg-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
                <UserIcon size={20} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-content">
                {t('pages.history.factCompanyTitle')}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {t('pages.history.factCompanyBody')}
              </p>
            </article>
            <article className="rounded-2xl border border-line bg-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
                <ShieldIcon size={20} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-content">
                {t('pages.history.factDistributorTitle')}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {t('pages.history.factDistributorBody')}
              </p>
            </article>
            <article className="rounded-2xl border border-line bg-panel p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
                <CheckIcon size={20} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-content">
                {t('pages.history.factProjectTitle')}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {t('pages.history.factProjectBody')}
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
            {t('pages.history.timelineTitle')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {t('pages.history.timelineLead')}
          </p>

          <ol className="mt-8 space-y-4">
            {milestones.map((phase) => (
              <li key={phase.id} className="rounded-2xl border border-line bg-canvas p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="fh-mono text-sm font-bold text-signal-strong dark:text-signal">
                    {phase.id}
                  </span>
                  <StatusPill status={phase.status} label={statusLabel(phase.status, t)} />
                  {phase.completedAt ? (
                    <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
                      <ClockIcon size={13} />
                      <time dateTime={phase.completedAt}>
                        {formatDate(phase.completedAt, lang)}
                      </time>
                    </span>
                  ) : phase.startedAt ? (
                    <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
                      <ClockIcon size={13} />
                      <time dateTime={phase.startedAt}>{formatDate(phase.startedAt, lang)}</time>
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-2 text-lg font-bold text-content">{phase.title}</h3>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{phase.objective}</p>
                {phase.deliverables.length > 0 ? (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {phase.deliverables.slice(0, 4).map((deliverable) => (
                      <li key={deliverable} className="flex gap-2 text-xs leading-5 text-muted">
                        <CheckIcon
                          size={13}
                          className="mt-0.5 shrink-0 text-signal-strong dark:text-signal"
                        />
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
            {nextPhase ? (
              <li className="rounded-2xl border border-dashed border-line bg-canvas p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="fh-mono text-sm font-bold text-signal-strong dark:text-signal">
                    {nextPhase.id}
                  </span>
                  <StatusPill status={nextPhase.status} label={statusLabel(nextPhase.status, t)} />
                </div>
                <h3 className="mt-2 text-lg font-bold text-content">{nextPhase.title}</h3>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{nextPhase.objective}</p>
              </li>
            ) : null}
          </ol>

          <p className="mt-8 rounded-xl border border-line bg-canvas p-4 text-xs leading-5 text-muted">
            {t('pages.history.sourceNote')}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-shell gap-8 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div>
            <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
              {t('pages.history.pendingTitle')}
            </h2>
            <div className="mt-4 rounded-2xl border border-[#e0b562] bg-[#fff8e6] p-5 text-[#4a3200] dark:border-[#5c4315] dark:bg-[#201706] dark:text-[#f5dfb2] sm:p-6">
              <p className="text-sm leading-7">{t('pages.history.pendingBody')}</p>
            </div>
            <h3 className="mt-8 text-lg font-bold text-content">
              {t('pages.history.missingTitle')}
            </h3>
            <ul className="mt-3 space-y-2">
              {[
                t('pages.history.missingItem1'),
                t('pages.history.missingItem2'),
                t('pages.history.missingItem3'),
                t('pages.history.missingItem4'),
              ].map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-6 text-muted">
                  <ClockIcon
                    size={15}
                    className="mt-1 shrink-0 text-signal-strong dark:text-signal"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
              {t('pages.history.principlesTitle')}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{t('pages.history.principlesLead')}</p>
            <div className="mt-5 space-y-3">
              {[
                {
                  title: t('pages.history.principle1Title'),
                  body: t('pages.history.principle1Body'),
                  icon: <ShieldIcon size={18} />,
                },
                {
                  title: t('pages.history.principle2Title'),
                  body: t('pages.history.principle2Body'),
                  icon: <CheckIcon size={18} />,
                },
                {
                  title: t('pages.history.principle3Title'),
                  body: t('pages.history.principle3Body'),
                  icon: <ClockIcon size={18} />,
                },
              ].map((principle) => (
                <div
                  key={principle.title}
                  className="flex gap-3 rounded-xl border border-line bg-panel p-4"
                >
                  <span className="mt-0.5 text-signal-strong dark:text-signal">
                    {principle.icon}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-content">{principle.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-muted">{principle.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
