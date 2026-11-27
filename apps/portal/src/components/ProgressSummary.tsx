import { Link } from 'react-router-dom'
import type { Roadmap } from '@factronics/content'
import { calculateRoadmapProgress } from '@factronics/domain'
import { useI18n } from '@factronics/i18n'
import { ArrowRightIcon, ProgressBar } from '@factronics/ui'

export function ProgressSummary({ roadmap }: { roadmap: Roadmap }) {
  const { t } = useI18n()
  const progress = calculateRoadmapProgress(roadmap)
  const current = roadmap.phases.find((phase) => phase.id === roadmap.currentPhase)

  return (
    <div
      className="overflow-hidden rounded-2xl border border-line bg-panel shadow-panel"
      data-testid="progress-summary"
    >
      <div className="fh-hazard" aria-hidden="true" />
      <div className="p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <p className="fh-mono text-[0.68rem] font-bold uppercase tracking-technical text-muted">
            {t('portal.roadmapProgress')}
          </p>
          <span className="rounded-md border border-line bg-raised px-2 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-[0.12em] text-muted">
            {roadmap.currentPhase}
          </span>
        </div>

        <div className="mt-5 flex items-end gap-3">
          <span className="fh-display text-6xl font-semibold leading-none text-content">
            {progress.percent}
          </span>
          <span className="mb-1 text-2xl font-semibold text-signal-strong dark:text-signal">%</span>
        </div>
        <p className="mt-2 text-sm text-muted">
          {t('common.progressDetail', {
            completed: progress.completed,
            total: progress.total,
            percent: progress.percent,
          })}
        </p>

        <ProgressBar
          className="mt-5"
          value={progress.percent}
          label={t('portal.roadmapProgress')}
          showValue={false}
        />

        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-line bg-raised p-3">
            <dt className="text-xs text-muted">{t('common.phases')}</dt>
            <dd className="mt-1 font-mono text-lg font-bold">{roadmap.phases.length}</dd>
          </div>
          <div className="rounded-lg border border-line bg-raised p-3">
            <dt className="text-xs text-muted">{t('common.subphases')}</dt>
            <dd className="mt-1 font-mono text-lg font-bold">{progress.total}</dd>
          </div>
          <div className="rounded-lg border border-line bg-raised p-3">
            <dt className="text-xs text-muted">{t('portal.currentPhase')}</dt>
            <dd className="mt-1 font-mono text-lg font-bold">
              {current ? `${current.id} · ${current.title}` : roadmap.currentPhase}
            </dd>
          </div>
          <div className="rounded-lg border border-line bg-raised p-3">
            <dt className="text-xs text-muted">{t('common.completed')}</dt>
            <dd className="mt-1 font-mono text-lg font-bold">{progress.completed}</dd>
          </div>
        </dl>

        <Link
          to="/roadmap"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink transition-colors hover:bg-[#ffb844]"
        >
          {t('portal.roadmapCta')}
          <ArrowRightIcon size={16} />
        </Link>
      </div>
    </div>
  )
}
