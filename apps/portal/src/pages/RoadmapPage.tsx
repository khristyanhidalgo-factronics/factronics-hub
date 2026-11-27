import type { RoadmapPhase } from '@factronics/content'
import { calculateRoadmapProgress, type PhaseProgress } from '@factronics/domain'
import { useI18n } from '@factronics/i18n'
import {
  ArrowRightIcon,
  Badge,
  CheckIcon,
  ProgressBar,
  SectionHeading,
  StatusPill,
} from '@factronics/ui'
import { statusLabel } from '../lib/status'
import { useRoadmap } from '../lib/roadmap'

function CriteriaList({ items, title }: { items: string[]; title: string }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-content">{title}</h4>
      <ul className="mt-2 space-y-2 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CheckIcon size={15} className="mt-1 shrink-0 text-signal-strong dark:text-signal" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PhaseCard({
  phase,
  progress,
  current,
}: {
  phase: RoadmapPhase
  progress: PhaseProgress | undefined
  current: boolean
}) {
  const { t } = useI18n()
  const phasePercent = progress?.percent ?? 0

  return (
    <article
      id={`phase-${phase.id}`}
      className="scroll-mt-28 overflow-hidden rounded-2xl border border-line bg-panel"
    >
      <div className="border-b border-line p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="fh-mono text-sm font-bold text-signal-strong dark:text-signal">
            {phase.id}
          </span>
          <StatusPill status={phase.status} label={statusLabel(phase.status, t)} />
          {current ? <Badge tone="signal">{t('portal.currentPhase')}</Badge> : null}
          <span className="ml-auto fh-mono text-xs font-bold text-muted">{phasePercent}%</span>
        </div>
        <h2 className="fh-display mt-3 text-2xl font-semibold leading-tight text-content sm:text-3xl">
          {phase.title}
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{phase.objective}</p>
        <ProgressBar
          className="mt-5"
          value={phasePercent}
          label={`${phase.id} · ${t('common.progress')}`}
          showValue={false}
        />
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <Badge>
            {phase.subphases.length} {t('common.subphases')}
          </Badge>
          {phase.dependencies.length > 0 ? (
            <Badge>
              {t('pages.roadmap.dependencies')}: {phase.dependencies.join(', ')}
            </Badge>
          ) : null}
          <Badge>
            {t('common.updated')}: {phase.completedAt ?? phase.startedAt ?? '—'}
          </Badge>
        </div>
      </div>

      <details className="group" open={current}>
        <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-4 text-sm font-bold text-content transition-colors hover:bg-raised sm:px-6">
          <ArrowRightIcon size={16} className="transition-transform group-open:rotate-90" />
          {t('common.details')}
        </summary>
        <div className="grid gap-8 border-t border-line px-5 py-6 sm:px-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-content">{t('common.subphases')}</h3>
              <ul className="mt-3 space-y-3">
                {phase.subphases.map((subphase) => (
                  <li key={subphase.id} className="rounded-xl border border-line bg-raised p-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="fh-mono text-xs font-bold text-muted">{subphase.id}</span>
                      <StatusPill
                        status={subphase.status}
                        label={statusLabel(subphase.status, t)}
                      />
                    </div>
                    <p className="mt-2 text-sm font-semibold text-content">{subphase.title}</p>
                    <ul className="mt-2 space-y-1 text-xs leading-5 text-muted">
                      {subphase.acceptanceCriteria.map((criterion) => (
                        <li key={criterion}>— {criterion}</li>
                      ))}
                    </ul>
                    {subphase.evidence.length > 0 ? (
                      <p className="fh-mono mt-2 break-all text-[0.65rem] text-muted">
                        {subphase.evidence.join(' · ')}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <CriteriaList title={t('pages.roadmap.deliverables')} items={phase.deliverables} />
            <CriteriaList title={t('pages.roadmap.acceptance')} items={phase.acceptanceCriteria} />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-content">{t('pages.roadmap.risks')}</h3>
              <ul className="mt-3 space-y-3">
                {phase.risks.map((risk) => (
                  <li key={risk.id} className="rounded-xl border border-line bg-raised p-3.5">
                    <p className="fh-mono text-[0.65rem] font-bold text-muted">{risk.id}</p>
                    <p className="mt-1 text-sm font-semibold text-content">{risk.description}</p>
                    <p className="mt-1 text-xs leading-5 text-muted">{risk.mitigation}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-content">{t('pages.roadmap.evidence')}</h3>
              {phase.evidence.length > 0 ? (
                <ul className="mt-2 space-y-1.5">
                  {phase.evidence.map((item) => (
                    <li key={item} className="fh-mono break-all text-xs text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-muted">{t('pages.roadmap.noEvidence')}</p>
              )}
            </div>
          </div>
        </div>
      </details>
    </article>
  )
}

export function RoadmapPage() {
  const { t } = useI18n()
  const { data: roadmap } = useRoadmap()
  const progress = calculateRoadmapProgress(roadmap)

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="fh-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-shell px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow="ROADMAP"
            title={t('pages.roadmap.title')}
            lead={t('pages.roadmap.lead')}
          />
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-line bg-panel p-5 shadow-lift sm:p-7">
            <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="fh-mono text-[0.68rem] font-bold uppercase tracking-technical text-muted">
                  {t('portal.roadmapProgress')}
                </p>
                <p className="fh-display mt-2 text-5xl font-semibold leading-none">
                  {progress.percent}
                  <span className="ml-1 text-xl text-signal-strong dark:text-signal">%</span>
                </p>
                <p className="mt-2 text-sm text-muted">
                  {t('common.progressDetail', {
                    completed: progress.completed,
                    total: progress.total,
                    percent: progress.percent,
                  })}
                </p>
              </div>
              <dl className="grid grid-cols-3 gap-3 text-center">
                <div className="rounded-lg border border-line bg-raised px-3 py-2">
                  <dt className="text-[0.65rem] uppercase tracking-wide text-muted">
                    {t('common.phases')}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-bold">{roadmap.phases.length}</dd>
                </div>
                <div className="rounded-lg border border-line bg-raised px-3 py-2">
                  <dt className="text-[0.65rem] uppercase tracking-wide text-muted">
                    {t('common.completed')}
                  </dt>
                  <dd className="mt-1 font-mono text-lg font-bold">{progress.completed}</dd>
                </div>
                <div className="rounded-lg border border-line bg-raised px-3 py-2">
                  <dt className="text-[0.65rem] uppercase tracking-wide text-muted">
                    {t('common.updated')}
                  </dt>
                  <dd className="mt-1 font-mono text-xs font-bold">{roadmap.updatedAt}</dd>
                </div>
              </dl>
            </div>
            <ProgressBar
              className="mt-6"
              value={progress.percent}
              label={t('portal.roadmapProgress')}
              showValue={false}
            />
            <p className="mt-4 text-xs leading-5 text-muted">{t('pages.roadmap.note')}</p>
          </div>

          <div className="mt-8 space-y-4">
            {roadmap.phases.map((phase) => (
              <PhaseCard
                key={phase.id}
                phase={phase}
                progress={progress.byPhase[phase.id]}
                current={phase.id === roadmap.currentPhase}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
