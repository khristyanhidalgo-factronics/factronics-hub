import type { KeyboardEvent } from 'react'
import { NavLink } from 'react-router-dom'
import { useI18n, type MessageKey } from '@factronics/i18n'
import { cn } from '@factronics/ui'

export interface NavItem {
  to: string
  label: MessageKey
}

export const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'nav.home' },
  { to: '/historia', label: 'nav.history' },
  { to: '/ecosistema', label: 'nav.ecosystem' },
  { to: '/equipo', label: 'nav.team' },
  { to: '/novedades', label: 'nav.news' },
  { to: '/roadmap', label: 'nav.roadmap' },
  { to: '/legal', label: 'nav.legal' },
]

/**
 * Navegación por flechas para teclado y D-pad. No sustituye al tabulador:
 * añade un atajo coherente entre enlaces del mismo grupo.
 */
export function handleNavKeyDown(event: KeyboardEvent<HTMLElement>): void {
  const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End']
  if (!keys.includes(event.key)) return

  const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]'))
  const currentIndex = links.indexOf(document.activeElement as HTMLAnchorElement)
  if (currentIndex === -1) return

  event.preventDefault()
  let nextIndex = currentIndex

  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (currentIndex + 1) % links.length
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (currentIndex - 1 + links.length) % links.length
  } else if (event.key === 'Home') {
    nextIndex = 0
  } else if (event.key === 'End') {
    nextIndex = links.length - 1
  }

  links[nextIndex]?.focus()
}

export function NavLinks({
  items = NAV_ITEMS,
  layout = 'desktop',
  ariaLabel,
  onNavigate,
}: {
  items?: readonly NavItem[]
  layout?: 'desktop' | 'mobile'
  ariaLabel?: string
  onNavigate?: () => void
}) {
  const { t } = useI18n()

  return (
    <nav
      aria-label={ariaLabel ?? t('common.mainNav')}
      onKeyDown={handleNavKeyDown}
      className={cn(
        layout === 'desktop' ? 'hidden items-center gap-1 xl:flex' : 'flex flex-col gap-1',
      )}
    >
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'inline-flex min-h-11 items-center rounded-md text-sm font-semibold transition-colors',
              layout === 'desktop' ? 'border-b-2 px-2' : 'min-h-12 px-3 text-base hover:bg-raised',
              layout === 'desktop'
                ? isActive
                  ? 'border-signal text-content'
                  : 'border-transparent text-muted hover:text-content'
                : isActive
                  ? 'bg-raised text-content'
                  : 'text-muted hover:bg-raised hover:text-content',
            )
          }
        >
          {t(item.label)}
        </NavLink>
      ))}
    </nav>
  )
}
