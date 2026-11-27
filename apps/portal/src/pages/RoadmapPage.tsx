import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import type { RoadmapPhase, RoadmapStatus } from '@factronics/content'
import { roadmapStatusSchema } from '@factronics/content'
import { calculateRoadmapProgress, type PhaseProgress } from '@factronics/domain'
import { useI18n } from '@factronics/i18n'
import {
  ArrowRightIcon,
  Badge,
  CheckIcon,
  ExternalLinkIcon,
  FilterIcon,
  ProgressBar,
  StatusPill,
} from '@factronics/ui'
import { EvidenceList } from '../components/EvidenceList'
import { PageHero } from '../components/PageHero'
import { formatDate } from '../lib/format-date'
import { CHANGELOG_URL } from '../lib/site'
import { statusLabel } from '../lib/status'
import { useRoadmap } from '../lib/roadmap'
import { usePageMeta } from '../lib/use-page-meta'

const STATUS_ORDER: readonly RoadmapStatus[] = ['completada', 'en_curso', 'pendiente', 'bloqueada']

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
  open,
  lang,
}: {
  phase: RoadmapPhase
  progress: PhaseProgress | undefined
  current: boolean
  open: boolean
  lang: 'es' | 'en'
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
            {t('common.updated')}:{' '}
            {phase.completedAt
              ? formatDate(phase.completedAt, lang)
              : phase.startedAt
                ? formatDate(phase.startedAt, lang)
                : t('common.notAvailable')}
          </Badge>
        </div>
        <Link
          to={`/roadmap/${phase.id}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
        >
          {t('pages.roadmap.viewPhase', { phase: phase.id })}
          <ArrowRightIcon size={15} />
        </Link>
      </div>

      <details className="group" open={open}>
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
              <EvidenceList items={phase.evidence} emptyLabel={t('pages.roadmap.noEvidence')} />
            </div>
          </div>
        </div>
      </details>
    </article>
  )
}

export function RoadmapPage() {
  const { t, lang } = useI18n()
  usePageMeta('pages.roadmap.title', 'pages.roadmap.lead')
  const { data: roadmap } = useRoadmap()
  const progress = calculateRoadmapProgress(roadmap)
  const [searchParams, setSearchParams] = useSearchParams()

  const statusParam = searchParams.get('estado') ?? ''
  const phaseParam = searchParams.get('fase') ?? ''
  const status = roadmapStatusSchema.safeParse(statusParam).success
    ? (statusParam as RoadmapStatus)
    : ''
  const phaseFilter = roadmap.phases.some((phase) => phase.id === phaseParam) ? phaseParam : ''

  const filteredPhases = useMemo(
    () =>
      roadmap.phases.filter(
        (phase) =>
          (!status || phase.status === status) && (!phaseFilter || phase.id === phaseFilter),
      ),
    [roadmap.phases, status, phaseFilter],
  )

  const filteredProgress = calculateRoadmapProgress({ phases: filteredPhases })
  const activeFilters = Boolean(status || phaseFilter)

  const statusCounts = useMemo(() => {
    const counts = {} as Record<RoadmapStatus, number>
    for (const item of STATUS_ORDER) {
      counts[item] = roadmap.phases.filter((phase) => phase.status === item).length
    }
    return counts
  }, [roadmap.phases])

  function updateFilter(key: 'estado' | 'fase', value: string) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  return (
    <>
      <PageHero
        eyebrow={t('pages.roadmap.eyebrow')}
        title={t('pages.roadmap.title')}
        lead={t('pages.roadmap.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.roadmap') }]}
      />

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
                  <dd className="mt-1 font-mono text-xs font-bold">
                    {formatDate(roadmap.updatedAt, lang)}
                  </dd>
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

          <div className="mt-6 rounded-2xl border border-line bg-panel p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <FilterIcon size={18} className="text-signal-strong dark:text-signal" />
              <h2 className="text-sm font-bold text-content">{t('pages.roadmap.filtersTitle')}</h2>
            </div>

            <fieldset className="mt-4">
              <legend className="text-xs font-bold uppercase tracking-wide text-muted">
                {t('pages.roadmap.filterStatus')}
              </legend>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={!status}
                  onClick={() => updateFilter('estado', '')}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors ${
                    !status
                      ? 'border-signal bg-signal text-ink'
                      : 'border-line bg-panel text-muted hover:bg-raised hover:text-content'
                  }`}
                >
                  {t('pages.roadmap.allStatuses')}
                  <span className="fh-mono text-xs">{roadmap.phases.length}</span>
                </button>
                {STATUS_ORDER.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={status === item}
                    onClick={() => updateFilter('estado', item)}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-semibold transition-colors ${
                      status === item
                        ? 'border-signal bg-signal text-ink'
                        : 'border-line bg-panel text-muted hover:bg-raised hover:text-content'
                    }`}
                  >
                    {statusLabel(item, t)}
                    <span className="fh-mono text-xs">{statusCounts[item]}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="sm:max-w-xs sm:flex-1">
                <label
                  htmlFor="roadmap-phase-filter"
                  className="text-xs font-bold uppercase tracking-wide text-muted"
                >
                  {t('pages.roadmap.filterPhase')}
                </label>
                <select
                  id="roadmap-phase-filter"
                  value={phaseFilter}
                  onChange={(event) => updateFilter('fase', event.target.value)}
                  className="mt-2 min-h-11 w-full rounded-lg border border-line bg-panel px-3 text-sm text-content"
                >
                  <option value="">{t('pages.roadmap.allPhases')}</option>
                  {roadmap.phases.map((phase) => (
                    <option key={phase.id} value={phase.id}>
                      {phase.id} · {phase.title}
                    </option>
                  ))}
                </select>
              </div>
              {activeFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
                >
                  {t('pages.roadmap.clearFilters')}
                </button>
              ) : null}
            </div>

            <p className="mt-4 text-xs text-muted" aria-live="polite">
              {t('pages.roadmap.showing', {
                shown: filteredPhases.length,
                total: roadmap.phases.length,
              })}
            </p>
          </div>

          {activeFilters && filteredPhases.length > 0 ? (
            <div className="mt-6 rounded-2xl border border-line bg-raised p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-content">
                  {t('pages.roadmap.filteredProgress')}
                </p>
                <p className="fh-mono text-xs font-bold text-signal-strong dark:text-signal">
                  {filteredProgress.percent}%
                </p>
              </div>
              <ProgressBar
                className="mt-3"
                value={filteredProgress.percent}
                label={t('pages.roadmap.filteredProgress')}
                showValue={false}
              />
              <p className="mt-2 text-xs text-muted">
                {t('common.progressDetail', {
                  completed: filteredProgress.completed,
                  total: filteredProgress.total,
                  percent: filteredProgress.percent,
                })}
              </p>
            </div>
          ) : null}

          {filteredPhases.length > 0 ? (
            <div className="mt-8 space-y-4">
              {filteredPhases.map((phase) => (
                <PhaseCard
                  key={phase.id}
                  phase={phase}
                  progress={progress.byPhase[phase.id]}
                  current={phase.id === roadmap.currentPhase}
                  open={activeFilters && filteredPhases.length === 1}
                  lang={lang}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-panel p-8 text-center">
              <h2 className="fh-display text-2xl font-semibold text-content">
                {t('pages.roadmap.noResultsTitle')}
              </h2>
              <p className="mt-2 text-sm text-muted">{t('pages.roadmap.noResultsBody')}</p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex min-h-11 items-center justify-center rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
              >
                {t('pages.roadmap.clearFilters')}
              </button>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-line bg-panel p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="fh-display text-xl font-semibold text-content">
                {t('pages.roadmap.releaseNotesTitle')}
              </h2>
              <p className="mt-1 text-sm leading-6 text-muted">
                {t('pages.roadmap.releaseNotesLead')}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/novedades"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink hover:bg-[#ffb844]"
              >
                {t('pages.roadmap.releaseNotesCta')}
                <ArrowRightIcon size={15} />
              </Link>
              <a
                href={CHANGELOG_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line bg-panel px-4 text-sm font-semibold text-content hover:bg-raised"
              >
                {t('pages.roadmap.changelogCta')}
                <ExternalLinkIcon size={14} />
              </a>
            </div>
          </div>

          <p className="mt-6 text-xs leading-5 text-muted">{t('pages.roadmap.dataLanguageNote')}</p>
        </div>
      </section>
    </>
  )
}
