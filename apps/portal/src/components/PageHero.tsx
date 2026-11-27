import type { ReactNode } from 'react'
import { SectionHeading } from '@factronics/ui'
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs'

export function PageHero({
  eyebrow,
  title,
  lead,
  breadcrumbs,
  children,
}: {
  eyebrow?: string
  title: string
  lead?: string
  breadcrumbs?: BreadcrumbItem[]
  children?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="fh-grid absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,165,36,0.12),transparent_40%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-shell px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? <Breadcrumbs items={breadcrumbs} /> : null}
        <div className={breadcrumbs && breadcrumbs.length > 0 ? 'mt-6' : ''}>
          <SectionHeading as="h1" eyebrow={eyebrow} title={title} lead={lead} />
        </div>
        {children ? <div className="mt-8">{children}</div> : null}
      </div>
    </section>
  )
}
