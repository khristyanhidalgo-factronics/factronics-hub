import { cn } from './cn'

export type LanguageValue = 'es' | 'en'

export function LanguageSwitch({
  value,
  onChange,
  label,
  labels = { es: 'ES', en: 'EN' },
  titles = { es: 'Español', en: 'English' },
  className,
}: {
  value: LanguageValue
  onChange: (language: LanguageValue) => void
  label: string
  labels?: Record<LanguageValue, string>
  titles?: Record<LanguageValue, string>
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex rounded-lg border border-line bg-panel p-1 text-xs font-bold',
        className,
      )}
    >
      {(['es', 'en'] as const).map((language) => (
        <button
          key={language}
          type="button"
          onClick={() => onChange(language)}
          aria-pressed={value === language}
          aria-label={titles[language]}
          title={titles[language]}
          className={cn(
            'min-h-9 min-w-9 rounded-md px-2 transition-colors',
            value === language
              ? 'bg-signal text-ink'
              : 'text-muted hover:bg-raised hover:text-content',
          )}
        >
          {labels[language]}
        </button>
      ))}
    </div>
  )
}
