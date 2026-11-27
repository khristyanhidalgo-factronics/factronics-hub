import type { ReactNode } from 'react'
import { cn } from './cn'

export type AlertTone = 'info' | 'warning' | 'danger'

const tones: Record<AlertTone, string> = {
  info: 'border-[#b6c9e4] bg-[#eef4fc] text-[#15304f] dark:border-[#2a4263] dark:bg-[#0d1a2b] dark:text-[#c9dcf6]',
  warning:
    'border-[#e0b562] bg-[#fff8e6] text-[#5f3a00] dark:border-[#5c4315] dark:bg-[#201706] dark:text-[#fbd38d]',
  danger:
    'border-[#f4b4b4] bg-[#fff1f1] text-[#7f1d1d] dark:border-[#6b1f1f] dark:bg-[#2a1010] dark:text-[#fca5a5]',
}

export function Alert({
  tone = 'info',
  title,
  children,
  className,
}: {
  tone?: AlertTone
  title?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn('rounded-xl border p-4 text-sm leading-6', tones[tone], className)}
    >
      {title ? <p className="mb-1 font-bold">{title}</p> : null}
      <div>{children}</div>
    </div>
  )
}
