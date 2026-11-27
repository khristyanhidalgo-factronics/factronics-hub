import { useId } from 'react'
import { cn } from './cn'

export function ProgressBar({
  value,
  label,
  showValue = true,
  className,
}: {
  value: number
  label: string
  showValue?: boolean
  className?: string
}) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)))
  const labelId = useId()

  return (
    <div className={cn('w-full', className)}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <span id={labelId} className="text-sm font-semibold text-content">
          {label}
        </span>
        {showValue ? (
          <span className="fh-mono text-xs font-bold text-signal-strong dark:text-signal">
            {clamped}%
          </span>
        ) : null}
      </div>
      <div
        role="progressbar"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        className="h-2 overflow-hidden rounded-full bg-raised ring-1 ring-inset ring-line"
      >
        <div
          className="h-full rounded-full bg-signal transition-[width] duration-500"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  )
}
