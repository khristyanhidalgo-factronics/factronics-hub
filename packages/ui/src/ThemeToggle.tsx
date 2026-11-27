import { cn } from './cn'
import { MoonIcon, SunIcon } from './icons'

export function ThemeToggle({
  theme,
  onToggle,
  label,
  compact = false,
  labels = { light: 'Claro', dark: 'Oscuro' },
  className,
}: {
  theme: 'light' | 'dark'
  onToggle: () => void
  label: string
  compact?: boolean
  labels?: { light: string; dark: string }
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-panel px-3 text-sm font-semibold text-content transition-colors hover:bg-raised',
        compact && 'min-w-11 px-0',
        className,
      )}
    >
      {theme === 'dark' ? <SunIcon size={18} /> : <MoonIcon size={18} />}
      {compact ? null : <span>{theme === 'dark' ? labels.light : labels.dark}</span>}
    </button>
  )
}
