import type { ReactNode } from 'react'
import { Badge } from '@factronics/ui'

export function EmptyState({
  icon,
  badge,
  title,
  children,
  action,
}: {
  icon: ReactNode
  badge?: string
  title: string
  children: ReactNode
  action?: ReactNode
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-panel p-6 text-center sm:p-10">
      <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-raised text-signal-strong dark:text-signal">
        {icon}
      </span>
      {badge ? (
        <div className="mt-4">
          <Badge tone="signal">{badge}</Badge>
        </div>
      ) : null}
      <h2 className="fh-display mt-4 text-2xl font-semibold text-content">{title}</h2>
      <div className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted">{children}</div>
      {action ? <div className="mt-6 flex flex-wrap justify-center gap-3">{action}</div> : null}
    </div>
  )
}
