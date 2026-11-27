import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useI18n, type MessageKey } from '@factronics/i18n'
import { calculateRoadmapProgress } from '@factronics/domain'
import {
  ArrowRightIcon,
  Badge,
  Button,
  ButtonLink,
  CheckIcon,
  ClockIcon,
  DownloadIcon,
  ExternalLinkIcon,
  NewspaperIcon,
  ProgressBar,
  SectionHeading,
  ShieldIcon,
  StatusPill,
  UserIcon,
} from '@factronics/ui'
import { ECOSYSTEM_MODULES } from '../content/ecosystem'
import { RELEASES } from '../content/releases'
import { EcosystemModuleIcon } from '../components/EcosystemModuleIcon'
import { ProgressSummary } from '../components/ProgressSummary'
import { formatDate } from '../lib/format-date'
import { getPlatformUrl } from '../lib/platform-url'
import { useRoadmap } from '../lib/roadmap'
import { statusLabel } from '../lib/status'
import { usePageMeta } from '../lib/use-page-meta'
import { CHANGELOG_URL } from '../lib/site'

const valueCards: ReadonlyArray<{
  icon: ReactNode
  title: MessageKey
  body: MessageKey
}> = [
  {
    icon: <ShieldIcon size={20} />,
    title: 'portal.valueSourceTitle',
    body: 'portal.valueSourceBody',
  },
  {
    icon: <DownloadIcon size={20} />,
    title: 'portal.valueOfflineTitle',
    body: 'portal.valueOfflineBody',
  },
  {
    icon: <CheckIcon size={20} />,
    title: 'portal.valueSecurityTitle',
    body: 'portal.valueSecurityBody',
  },
  {
    icon: <UserIcon size={20} />,
    title: 'portal.valueFieldTitle',
    body: 'portal.valueFieldBody',
  },
]

export function HomePage() {
  const { t, lang } = useI18n()
  usePageMeta('portal.title', 'portal.lead')
  const { data: roadmap } = useRoadmap()
  const platformUrl = getPlatformUrl()
  const progress = calculateRoadmapProgress(roadmap)
  const currentPhase = roadmap.phases.find((phase) => phase.id === roadmap.currentPhase)
  const completedPhases = roadmap.phases.filter((phase) => phase.status === 'completada').slice(-2)
  const nextPhase = roadmap.phases.find((phase) => phase.status === 'pendiente')

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="fh-grid absolute inset-0 opacity-40" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,165,36,0.15),transparent_42%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-shell gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14 lg:px-8 lg:py-24">
          <div>
            <Badge tone="signal">{t('portal.kicker')}</Badge>
            <h1 className="fh-display mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.02] text-content sm:text-5xl lg:text-6xl xl:text-7xl">
              {t('portal.title')}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {t('portal.lead')}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start">
              <ButtonLink
                href={platformUrl}
                target="_blank"
                rel="noreferrer"
                size="lg"
                leadingIcon={<ArrowRightIcon size={18} />}
                trailingIcon={<ExternalLinkIcon size={15} />}
              >
                {t('portal.ctaPlatform')}
              </ButtonLink>
              <div className="flex flex-col gap-1.5">
                <Button
                  size="lg"
                  variant="secondary"
                  disabled
                  aria-describedby="apk-availability"
                  leadingIcon={<DownloadIcon size={17} />}
                >
                  {t('portal.ctaApk')}
                </Button>
                <span id="apk-availability" className="text-xs text-muted">
                  {t('portal.ctaApkHint')}
                </span>
              </div>
            </div>

            <p className="mt-5 max-w-xl text-sm leading-6 text-muted">{t('portal.note')}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-xs text-muted">
              <span className="fh-mono uppercase tracking-[0.12em]">
                {t('common.languagesShort')}
              </span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>{t('portal.ctaPlatformHint')}</span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>{t('common.productStack')}</span>
            </div>
          </div>

          <ProgressSummary roadmap={roadmap} />
        </div>
      </section>

      <section className="border-b border-line bg-panel">
        <div className="mx-auto flex max-w-shell flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="signal">{t('portal.releaseLabel', { version: roadmap.version })}</Badge>
            <p className="text-sm text-muted">
              {currentPhase
                ? `${currentPhase.id} · ${currentPhase.title}`
                : t('portal.releaseStrip', {
                    version: roadmap.version,
                    phase: roadmap.currentPhase,
                  })}
            </p>
          </div>
          <Link
            to="/novedades"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-content hover:text-signal-strong dark:hover:text-signal"
          >
            {t('portal.newsCta')}
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('portal.valueEyebrow')}
            title={t('portal.valueTitle')}
            lead={t('portal.valueLead')}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {valueCards.map((card) => (
              <article key={card.title} className="rounded-2xl border border-line bg-panel p-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
                  {card.icon}
                </span>
                <h3 className="mt-4 text-base font-bold text-content">{t(card.title)}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{t(card.body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-16 sm:py-20">
        <div className="mx-auto grid max-w-shell gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
          <SectionHeading
            eyebrow={t('portal.missionEyebrow')}
            title={t('portal.missionTitle')}
            lead={t('portal.missionBody')}
          />
          <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-8">
            <Badge tone="signal">{t('common.draft')}</Badge>
            <ul className="mt-5 space-y-4">
              {[
                t('portal.missionPoint1'),
                t('portal.missionPoint2'),
                t('portal.missionPoint3'),
              ].map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-content">
                  <CheckIcon
                    size={16}
                    className="mt-1 shrink-0 text-signal-strong dark:text-signal"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-line pt-4 text-xs leading-5 text-muted">
              {t('portal.missionDraft')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('portal.ecosystemEyebrow')}
            title={t('portal.ecosystemTitle')}
            lead={t('portal.ecosystemLead')}
            action={
              <Link
                to="/ecosistema"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-content hover:text-signal-strong dark:hover:text-signal"
              >
                {t('portal.ecosystemCta')}
                <ArrowRightIcon size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM_MODULES.map((module) => {
              const phase = roadmap.phases.find((item) => item.id === module.phaseId)
              const phaseProgress = progress.byPhase[module.phaseId]
              return (
                <article
                  key={module.id}
                  className="flex flex-col rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-[#c9a35a] dark:hover:border-[#6b5424]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
                      <EcosystemModuleIcon icon={module.icon} />
                    </span>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge>{module.phaseId}</Badge>
                      {phase ? (
                        <StatusPill status={phase.status} label={statusLabel(phase.status, t)} />
                      ) : null}
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-content">{t(module.nameKey)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{t(module.summaryKey)}</p>
                  {phaseProgress ? (
                    <ProgressBar
                      className="mt-4"
                      value={phaseProgress.percent}
                      label={t('common.phaseProgress')}
                      showValue={false}
                    />
                  ) : null}
                  <p className="fh-mono mt-3 text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                    {module.sourceRef}
                  </p>
                  <Link
                    to={`/roadmap/${module.phaseId}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-line pt-3 text-sm font-semibold text-content hover:text-signal-strong dark:hover:text-signal"
                  >
                    {t('pages.ecosystem.phaseLink', { phase: module.phaseId })}
                    <ArrowRightIcon size={15} />
                  </Link>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-16 sm:py-20">
        <div className="mx-auto grid max-w-shell gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:px-8">
          <div>
            <SectionHeading
              eyebrow={t('portal.historyEyebrow')}
              title={t('portal.historyTitle')}
              lead={t('portal.historyLead')}
            />
            <ol className="mt-8 space-y-4">
              {completedPhases.map((phase) => (
                <li key={phase.id} className="rounded-2xl border border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="fh-mono text-xs font-bold text-signal-strong dark:text-signal">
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
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-base font-bold text-content">{phase.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{phase.objective}</p>
                </li>
              ))}
              {nextPhase ? (
                <li className="rounded-2xl border border-dashed border-line bg-canvas p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="fh-mono text-xs font-bold text-signal-strong dark:text-signal">
                      {nextPhase.id}
                    </span>
                    <StatusPill
                      status={nextPhase.status}
                      label={statusLabel(nextPhase.status, t)}
                    />
                  </div>
                  <h3 className="mt-2 text-base font-bold text-content">{nextPhase.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{nextPhase.objective}</p>
                </li>
              ) : null}
            </ol>
          </div>
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#e0b562] bg-[#fff8e6] p-6 dark:border-[#5c4315] dark:bg-[#201706] sm:p-8">
            <div>
              <Badge tone="signal">{t('common.pendingReview')}</Badge>
              <p className="mt-4 text-base leading-7 text-[#4a3200] dark:text-[#f5dfb2]">
                {t('portal.historyPending')}
              </p>
              <p className="mt-3 text-sm leading-6 text-[#6b4a12] dark:text-[#e8c98a]">
                {t('pages.history.pendingBody')}
              </p>
            </div>
            <Link
              to="/historia"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#4a3200] underline decoration-[#b98a2e] underline-offset-4 hover:decoration-[#4a3200] dark:text-[#fbd38d]"
            >
              {t('portal.historyCta')}
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={t('portal.newsEyebrow')}
            title={t('portal.newsTitle')}
            lead={t('portal.newsLead')}
            action={
              <Link
                to="/novedades"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-content hover:text-signal-strong dark:hover:text-signal"
              >
                {t('portal.newsCta')}
                <ArrowRightIcon size={16} />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {RELEASES.slice(0, 2).map((release) => (
              <article
                key={release.id}
                className="flex flex-col rounded-2xl border border-line bg-panel p-6"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="signal">
                    {t('common.version')} {release.version}
                  </Badge>
                  <Badge>
                    {release.status === 'released'
                      ? t('pages.news.statusReleased')
                      : t('pages.news.statusCurrent')}
                  </Badge>
                  <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted">
                    <ClockIcon size={13} />
                    <time dateTime={release.date}>{formatDate(release.date, lang)}</time>
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-content">{t(release.titleKey)}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted">{t(release.summaryKey)}</p>
                <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-sm">
                  <Link
                    to="/novedades"
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-content hover:text-signal-strong dark:hover:text-signal"
                  >
                    {t('pages.news.releaseNotesLink')}
                    <ArrowRightIcon size={15} />
                  </Link>
                  <a
                    href={CHANGELOG_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-muted hover:text-content"
                  >
                    {t('pages.news.changelogLink')}
                    <ExternalLinkIcon size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-panel py-16 sm:py-20">
        <div className="mx-auto grid max-w-shell gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <SectionHeading
              eyebrow={t('portal.trustEyebrow')}
              title={t('portal.trustTitle')}
              lead={t('portal.trustLead')}
            />
            <ul className="mt-8 space-y-3">
              {[t('portal.trustPoint1'), t('portal.trustPoint2'), t('portal.trustPoint3')].map(
                (point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-content">
                    <CheckIcon
                      size={16}
                      className="mt-1 shrink-0 text-signal-strong dark:text-signal"
                    />
                    <span>{point}</span>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-[#e0b562] bg-[#fff8e6] p-6 dark:border-[#5c4315] dark:bg-[#201706] sm:p-8">
            <div className="flex items-start gap-3">
              <NewspaperIcon
                size={22}
                className="mt-0.5 shrink-0 text-[#7a4a00] dark:text-[#fbd38d]"
              />
              <div>
                <p className="fh-mono text-[0.68rem] font-bold uppercase tracking-technical text-[#7a4a00] dark:text-[#fbd38d]">
                  {t('portal.disclaimerTitle')}
                </p>
                <p className="mt-3 text-base leading-7 text-[#4a3200] dark:text-[#f5dfb2]">
                  {t('portal.disclaimerBody')}
                </p>
              </div>
            </div>
            <Link
              to="/legal"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#4a3200] underline decoration-[#b98a2e] underline-offset-4 hover:decoration-[#4a3200] dark:text-[#fbd38d]"
            >
              {t('portal.trustCta')}
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
