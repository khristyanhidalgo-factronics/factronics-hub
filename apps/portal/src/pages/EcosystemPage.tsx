import { Link } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import { calculateRoadmapProgress } from '@factronics/domain'
import {
  ArrowRightIcon,
  Badge,
  CheckIcon,
  ProgressBar,
  ShieldIcon,
  StatusPill,
} from '@factronics/ui'
import { ECOSYSTEM_MODULES } from '../content/ecosystem'
import { EcosystemModuleIcon } from '../components/EcosystemModuleIcon'
import { PageHero } from '../components/PageHero'
import { useRoadmap } from '../lib/roadmap'
import { statusLabel } from '../lib/status'
import { usePageMeta } from '../lib/use-page-meta'

export function EcosystemPage() {
  const { t } = useI18n()
  usePageMeta('pages.ecosystem.title', 'pages.ecosystem.lead')
  const { data: roadmap } = useRoadmap()
  const progress = calculateRoadmapProgress(roadmap)

  return (
    <>
      <PageHero
        eyebrow={t('pages.ecosystem.eyebrow')}
        title={t('pages.ecosystem.title')}
        lead={t('pages.ecosystem.lead')}
        breadcrumbs={[{ label: t('nav.home'), to: '/' }, { label: t('nav.ecosystem') }]}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
            {t('pages.ecosystem.modulesTitle')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {t('pages.ecosystem.modulesLead')}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ECOSYSTEM_MODULES.map((module) => {
              const phase = roadmap.phases.find((item) => item.id === module.phaseId)
              const phaseProgress = progress.byPhase[module.phaseId]
              return (
                <article
                  key={module.id}
                  id={`module-${module.id}`}
                  className="flex scroll-mt-28 flex-col rounded-2xl border border-line bg-panel p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
                      <EcosystemModuleIcon icon={module.icon} size={24} />
                    </span>
                    <div className="flex flex-col items-end gap-1.5">
                      <Badge>{module.phaseId}</Badge>
                      {phase ? (
                        <StatusPill status={phase.status} label={statusLabel(phase.status, t)} />
                      ) : null}
                    </div>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-content">{t(module.nameKey)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{t(module.summaryKey)}</p>

                  {phase ? (
                    <>
                      <p className="mt-4 text-xs font-bold uppercase tracking-wide text-muted">
                        {phase.title}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {phase.deliverables.slice(0, 3).map((deliverable) => (
                          <li key={deliverable} className="flex gap-2 text-xs leading-5 text-muted">
                            <CheckIcon
                              size={13}
                              className="mt-0.5 shrink-0 text-signal-strong dark:text-signal"
                            />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}

                  {phaseProgress ? (
                    <ProgressBar
                      className="mt-4"
                      value={phaseProgress.percent}
                      label={t('common.phaseProgress')}
                      showValue={false}
                    />
                  ) : null}

                  <p className="fh-mono mt-3 text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                    {t('common.source')}: {module.sourceRef}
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

          <p className="mt-6 rounded-xl border border-line bg-panel p-4 text-xs leading-5 text-muted">
            {t('pages.ecosystem.statusNote')}
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <h2 className="fh-display text-2xl font-semibold text-content sm:text-3xl">
            {t('pages.ecosystem.chainTitle')}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
            {t('pages.ecosystem.chainLead')}
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              { title: t('pages.ecosystem.step1Title'), body: t('pages.ecosystem.step1Body') },
              { title: t('pages.ecosystem.step2Title'), body: t('pages.ecosystem.step2Body') },
              { title: t('pages.ecosystem.step3Title'), body: t('pages.ecosystem.step3Body') },
              { title: t('pages.ecosystem.step4Title'), body: t('pages.ecosystem.step4Body') },
            ].map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line bg-canvas p-5">
                <span className="fh-mono text-sm font-bold text-signal-strong dark:text-signal">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-content">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-2xl border border-[#e0b562] bg-[#fff8e6] p-6 dark:border-[#5c4315] dark:bg-[#201706] sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <ShieldIcon size={26} className="text-[#7a4a00] dark:text-[#fbd38d]" />
              <h2 className="fh-display mt-3 text-2xl font-semibold text-[#4a3200] dark:text-[#f5dfb2]">
                {t('pages.ecosystem.notTitle')}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#6b4a12] dark:text-[#e8c98a]">
                {t('pages.ecosystem.notLead')}
              </p>
            </div>
            <ul className="space-y-3">
              {[
                t('pages.ecosystem.not1'),
                t('pages.ecosystem.not2'),
                t('pages.ecosystem.not3'),
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-2 text-sm leading-6 text-[#4a3200] dark:text-[#f5dfb2]"
                >
                  <CheckIcon size={15} className="mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
