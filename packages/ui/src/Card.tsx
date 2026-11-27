import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('fh-panel rounded-2xl shadow-lift', className)} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow?: string
  title: string
  children?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('border-b border-line p-5 sm:p-6', className)}>
      {eyebrow ? (
        <p className="fh-mono text-[0.68rem] uppercase tracking-technical text-signal-strong dark:text-signal">
          {eyebrow}
        </p>
      ) : null}
      <h3 className="mt-2 text-xl font-semibold text-content">{title}</h3>
      {children ? <div className="mt-2 text-sm leading-6 text-muted">{children}</div> : null}
    </div>
  )
}
