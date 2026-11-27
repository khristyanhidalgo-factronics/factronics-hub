import { useId, type ReactNode } from 'react'
import { cn } from './cn'

export function SectionHeading({
  eyebrow,
  title,
  lead,
  action,
  as: Tag = 'h2',
  className,
}: {
  eyebrow?: string
  title: string
  lead?: string
  action?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}) {
  const titleId = useId()

  return (
    <div
      className={cn('flex flex-col gap-4 md:flex-row md:items-end md:justify-between', className)}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="fh-mono text-[0.7rem] font-bold uppercase tracking-technical text-signal-strong dark:text-signal">
            {eyebrow}
          </p>
        ) : null}
        <Tag
          id={titleId}
          className="fh-display mt-2 text-3xl font-semibold leading-tight text-content sm:text-4xl"
        >
          {title}
        </Tag>
        {lead ? <p className="mt-3 text-base leading-7 text-muted">{lead}</p> : null}
      </div>
      {action}
    </div>
  )
}
