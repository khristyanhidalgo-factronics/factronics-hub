import type { ReactNode } from 'react'
import { cn } from './cn'

export type BadgeTone = 'neutral' | 'signal' | 'success' | 'danger'

const tones: Record<BadgeTone, string> = {
  neutral: 'border-line bg-raised text-muted',
  signal:
    'border-[#e0b562] bg-signal-soft text-[#7a4a00] dark:border-[#5c4315] dark:text-[#fbd38d]',
  success:
    'border-[#a7e3bd] bg-[#dcfce7] text-[#14532d] dark:border-[#14532d] dark:bg-[#062c1b] dark:text-[#8ce7b1]',
  danger:
    'border-[#f4b4b4] bg-[#fee2e2] text-[#7f1d1d] dark:border-[#6b1f1f] dark:bg-[#351313] dark:text-[#fca5a5]',
}

export function Badge({
  children,
  tone = 'neutral',
  className,
  title,
}: {
  children: ReactNode
  tone?: BadgeTone
  className?: string
  title?: string
}) {
  return (
    <span
      title={title}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.08em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
