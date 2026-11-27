import type { ReactNode } from 'react'
import {
  AcademicCapIcon,
  BookIcon,
  CalculatorIcon,
  CubeIcon,
  DownloadIcon,
  ExternalLinkIcon,
  PackageIcon,
  ShieldIcon,
  UserIcon,
  ArrowRightIcon,
  Badge,
  Button,
  ButtonLink,
  SectionHeading,
} from '@factronics/ui'
import { useI18n } from '@factronics/i18n'
import { getPlatformUrl } from '../lib/platform-url'
import { useRoadmap } from '../lib/roadmap'
import { ProgressSummary } from '../components/ProgressSummary'

function ModuleCard({
  icon,
  title,
  description,
  phase,
}: {
  icon: ReactNode
  title: string
  description: string
  phase: string
}) {
  const { t } = useI18n()
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-panel p-5 transition-colors hover:border-[#c9a35a] dark:hover:border-[#6b5424]">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-raised text-signal-strong dark:text-signal">
          {icon}
        </span>
        <Badge>{phase}</Badge>
      </div>
      <h3 className="mt-5 text-lg font-bold text-content">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-muted">{description}</p>
      <p className="fh-mono mt-5 border-t border-line pt-3 text-[0.65rem] uppercase tracking-[0.12em] text-muted">
        {t('common.soonPhase', { phase })} · {t('common.inConstruction')}
      </p>
    </article>
  )
}

export function HomePage() {
  const { t } = useI18n()
  const { data: roadmap } = useRoadmap()
  const platformUrl = getPlatformUrl()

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
              <span className="fh-mono uppercase tracking-[0.12em]">ES / EN</span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>{t('portal.ctaPlatformHint')}</span>
              <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
              <span>PWA + Android</span>
            </div>
          </div>

          <ProgressSummary roadmap={roadmap} />
        </div>
      </section>

      <section className="border-b border-line bg-panel">
        <div className="mx-auto flex max-w-shell flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Badge tone="signal">{t('portal.releaseLabel')}</Badge>
            <p className="text-sm text-muted">{t('portal.releaseBody')}</p>
          </div>
          <p className="fh-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
            {t('common.status')}: {t('common.completed')} · F0
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="ECOSISTEMA"
            title={t('portal.modulesTitle')}
            lead={t('portal.modulesLead')}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ModuleCard
              icon={<CalculatorIcon size={22} />}
              title={t('common.calculatorName')}
              description={t('portal.moduleCalculator')}
              phase="F3"
            />
            <ModuleCard
              icon={<PackageIcon size={22} />}
              title="Partes y fallas 1880C"
              description={t('portal.moduleParts')}
              phase="F4"
            />
            <ModuleCard
              icon={<CubeIcon size={22} />}
              title={t('common.labsName')}
              description={t('portal.moduleLabs')}
              phase="F5"
            />
            <ModuleCard
              icon={<AcademicCapIcon size={22} />}
              title={t('common.academyName')}
              description={t('portal.moduleAcademy')}
              phase="F6"
            />
            <ModuleCard
              icon={<BookIcon size={22} />}
              title="Biblioteca técnica"
              description={t('portal.moduleLibrary')}
              phase="F7"
            />
            <ModuleCard
              icon={<UserIcon size={22} />}
              title="Perfiles y progreso"
              description={t('portal.moduleProfile')}
              phase="F8"
            />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-panel py-16 sm:py-20">
        <div className="mx-auto max-w-shell px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="MÉTODO" title={t('portal.pillarsTitle')} />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                number: '01',
                title: t('portal.pillar1Title'),
                body: t('portal.pillar1Body'),
                icon: <span className="fh-mono text-sm font-bold">01</span>,
              },
              {
                number: '02',
                title: t('portal.pillar2Title'),
                body: t('portal.pillar2Body'),
                icon: <span className="fh-mono text-sm font-bold">02</span>,
              },
              {
                number: '03',
                title: t('portal.pillar3Title'),
                body: t('portal.pillar3Body'),
                icon: <ShieldIcon size={18} />,
              },
            ].map((pillar) => (
              <div key={pillar.number} className="rounded-2xl border border-line bg-canvas p-6">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-panel text-signal-strong dark:text-signal">
                  {pillar.icon}
                </span>
                <h3 className="mt-5 text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-shell gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="rounded-2xl border border-[#e0b562] bg-[#fff8e6] p-6 dark:border-[#5c4315] dark:bg-[#201706] sm:p-8">
            <p className="fh-mono text-[0.68rem] font-bold uppercase tracking-technical text-[#7a4a00] dark:text-[#fbd38d]">
              {t('portal.disclaimerTitle')}
            </p>
            <p className="mt-3 text-base leading-7 text-[#4a3200] dark:text-[#f5dfb2]">
              {t('portal.disclaimerBody')}
            </p>
          </div>
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <div>
              <Badge tone="signal">{t('portal.releaseLabel')}</Badge>
              <h2 className="fh-display mt-4 text-3xl font-semibold leading-tight">
                {t('portal.roadmapTitle')}
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">{t('portal.roadmapLead')}</p>
            </div>
            <ButtonLink
              href={platformUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="mt-6 w-full sm:w-auto"
              trailingIcon={<ExternalLinkIcon size={15} />}
            >
              {t('portal.ctaPlatform')}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
