import { cn } from './cn'

export type StatusValue = 'pendiente' | 'en_curso' | 'completada' | 'bloqueada'

export function StatusPill({
  status,
  label,
  className,
}: {
  status: StatusValue
  label: string
  className?: string
}) {
  return (
    <span className={cn('status-pill', `status-${status}`, className)}>
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  )
}
