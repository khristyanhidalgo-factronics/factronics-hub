import { Link, useParams } from 'react-router-dom'
import { calculateRoadmapProgress } from '@factronics/domain'
import { useI18n } from '@factronics/i18n'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  Badge,
  CheckIcon,
  ClockIcon,
  ProgressBar,
  StatusPill,
} from '@factronics/ui'
import { EvidenceList } from '../components/EvidenceList'
import { NotFoundPage } from './NotFoundPage'
import { PageHero } from '../components/PageHero'
import { formatDate } from '../lib/format-date'
import { useRoadmap } from '../lib/roadmap'
import { statusLabel } from '../lib/status'
import { useRawPageMeta } from '../lib/use-page-meta'

function Checklist({ items, title }: { items: string[]; title: string }) {
  return (
    <section className="rounded-2xl border border-line bg-panel p-6">
      <h2 className="fh-display text-xl font-semibold text-content">{title}</h2>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2 text-sm leading-6 text-muted">
            <CheckIcon size={15} className="mt-1 shrink-0 text-signal-strong dark:text-signal" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PhaseDetailPage() {
  const { t, lang } = useI18n()
  const { phaseId } = useParams<{ phaseId: string }>()
  const { data: roadmap } = useRoadmap()
  const normalized = (phaseId ?? '').toUpperCase()
  const phase = roadmap.phases.find((item) => item.id === normalized)
  useRawPageMeta(phase ? `${phase.id} — ${phase.title}` : t('pages.notFound.title'))

  if (!phase) {
    return <NotFoundPage />
  }

  const progress = calculateRoadmapProgress(roadmap)
  const phaseProgress = progress.byPhase[phase.id]
  const current = phase.id === roadmap.currentPhase
  const index = roadmap.phases.findIndex((item) => item.id === phase.id)
  const previous = index > 0 ? roadmap.phases[index - 1] : undefined
  const next =
    index >= 0 && index < roadmap.phases.length - 1 ? roadmap.phases[index + 1] : undefined

  return (
    <>
      <PageHero
        eyebrow={t('pages.roadmap.detailEyebrow')}
        title={`${phase.id} — ${phase.title}`}
        lead={phase.objective}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.roadmap'), to: '/roadmap' },
          { label: phase.id },
        ]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={phase.status} label={statusLabel(phase.status, t)} />
          {current ? <Badge tone="signal">{t('portal.currentPhase')}</Badge> : null}
          <Badge>
            {phase.subphases.length} {t('common.subphases')}
          </Badge>
          {phase.completedAt ? (
            <Badge>
              {t('pages.roadmap.detailEnd')}: {formatDate(phase.completedAt, lang)}
            </Badge>
          ) : phase.startedAt ? (
            <Badge>
              {t('pages.roadmap.detailStart')}: {formatDate(phase.startedAt, lang)}
            </Badge>
          ) : null}
        </div>
        <div className="mt-6 max-w-2xl rounded-2xl border border-line bg-panel p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-bold text-content">{t('pages.roadmap.detailProgress')}</p>
            <p className="fh-mono text-xs font-bold text-signal-strong dark:text-signal">
              {phaseProgress?.percent ?? 0}%
            </p>
          </div>
          <ProgressBar
            className="mt-3"
            value={phaseProgress?.percent ?? 0}
            label={`${phase.id} · ${t('common.progress')}`}
            showValue={false}
          />
          <p className="mt-2 text-xs text-muted">
            {t('common.progressDetail', {
              completed: phaseProgress?.completed ?? 0,
              total: phaseProgress?.total ?? 0,
              percent: phaseProgress?.percent ?? 0,
            })}
          </p>
        </div>
      </PageHero>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <Link
              to="/roadmap"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
            >
              <ArrowLeftIcon size={15} />
              {t('pages.roadmap.detailBack')}
            </Link>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="fh-display text-xl font-semibold text-content">
                {t('pages.roadmap.detailSubphases')}
              </h2>
              <ul className="mt-4 space-y-3">
                {phase.subphases.map((subphase) => (
                  <li key={subphase.id} className="rounded-xl border border-line bg-raised p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="fh-mono text-xs font-bold text-muted">{subphase.id}</span>
                      <StatusPill
                        status={subphase.status}
                        label={statusLabel(subphase.status, t)}
                      />
                    </div>
                    <h3 className="mt-2 text-sm font-bold text-content">{subphase.title}</h3>
                    <ul className="mt-2 space-y-1 text-xs leading-5 text-muted">
                      {subphase.acceptanceCriteria.map((criterion) => (
                        <li key={criterion}>— {criterion}</li>
                      ))}
                    </ul>
                    {subphase.evidence.length > 0 ? (
                      <div className="mt-3 border-t border-line pt-2">
                        <EvidenceList
                          items={subphase.evidence}
                          emptyLabel={t('pages.roadmap.detailNoEvidence')}
                        />
                      </div>
                    ) : null}
                    {subphase.notes ? (
                      <p className="mt-2 text-xs leading-5 text-muted">{subphase.notes}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>

            <div className="space-y-4">
              <Checklist title={t('pages.roadmap.detailDeliverables')} items={phase.deliverables} />
              <Checklist
                title={t('pages.roadmap.detailAcceptance')}
                items={phase.acceptanceCriteria}
              />
              <section className="rounded-2xl border border-line bg-panel p-6">
                <h2 className="fh-display text-xl font-semibold text-content">
                  {t('pages.roadmap.detailDependencies')}
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {phase.dependencies.length > 0 ? (
                    phase.dependencies.map((dependency) => (
                      <Badge key={dependency}>{dependency}</Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted">{t('common.notAvailable')}</p>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon size={13} />
                    {t('pages.roadmap.detailStart')}:{' '}
                    {phase.startedAt ? formatDate(phase.startedAt, lang) : t('common.notAvailable')}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon size={13} />
                    {t('pages.roadmap.detailEnd')}:{' '}
                    {phase.completedAt
                      ? formatDate(phase.completedAt, lang)
                      : t('common.notAvailable')}
                  </span>
                </div>
              </section>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="fh-display text-xl font-semibold text-content">
                {t('pages.roadmap.detailRisks')}
              </h2>
              <ul className="mt-4 space-y-3">
                {phase.risks.map((risk) => (
                  <li key={risk.id} className="rounded-xl border border-line bg-raised p-4">
                    <p className="fh-mono text-[0.65rem] font-bold text-muted">{risk.id}</p>
                    <p className="mt-1 text-sm font-semibold text-content">{risk.description}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{risk.mitigation}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-line bg-panel p-6">
              <h2 className="fh-display text-xl font-semibold text-content">
                {t('pages.roadmap.detailEvidence')}
              </h2>
              <EvidenceList
                items={phase.evidence}
                emptyLabel={t('pages.roadmap.detailNoEvidence')}
              />
            </section>
          </div>

          <nav
            aria-label={t('pages.roadmap.title')}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            {previous ? (
              <Link
                to={`/roadmap/${previous.id}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
              >
                <ArrowLeftIcon size={15} />
                {t('pages.roadmap.previous')}: {previous.id}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={`/roadmap/${next.id}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised sm:ml-auto"
              >
                {t('pages.roadmap.next')}: {next.id}
                <ArrowRightIcon size={15} />
              </Link>
            ) : null}
          </nav>
        </div>
      </section>
    </>
  )
}
