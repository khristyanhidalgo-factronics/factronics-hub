import { Link, NavLink, Outlet } from 'react-router-dom'
import { useI18n, type MessageKey } from '@factronics/i18n'
import {
  AcademicCapIcon,
  Badge,
  BookIcon,
  BrandMark,
  CalculatorIcon,
  CubeIcon,
  HomeIcon,
  PackageIcon,
  SettingsIcon,
  ThemeToggle,
  UserIcon,
  WifiOffIcon,
  cn,
  type IconProps,
} from '@factronics/ui'
import type { ComponentType } from 'react'
import { isSupabaseConfigured } from '../lib/env'
import { useThemeStore } from '../lib/theme'
import { useOnline } from '../lib/use-online'
import { useThemeSync } from '../lib/use-theme-sync'

interface NavItem {
  to: string
  label: MessageKey
  icon: ComponentType<IconProps>
}

const primaryNav: NavItem[] = [
  { to: '/', label: 'common.home', icon: HomeIcon },
  { to: '/calculadora', label: 'pwa.navCalculator', icon: CalculatorIcon },
  { to: '/partes', label: 'pwa.navParts', icon: PackageIcon },
  { to: '/academia', label: 'pwa.navAcademy', icon: AcademicCapIcon },
  { to: '/biblioteca', label: 'pwa.moduleLibraryTitle', icon: BookIcon },
  { to: '/labs', label: 'common.labsName', icon: CubeIcon },
  { to: '/perfil', label: 'pwa.navProfile', icon: UserIcon },
]

const bottomNav: NavItem[] = [
  { to: '/', label: 'pwa.navHome', icon: HomeIcon },
  { to: '/calculadora', label: 'pwa.navCalculator', icon: CalculatorIcon },
  { to: '/partes', label: 'pwa.navParts', icon: PackageIcon },
  { to: '/academia', label: 'pwa.navAcademy', icon: AcademicCapIcon },
]

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-semibold transition-colors',
    isActive ? 'bg-signal text-ink' : 'text-muted hover:bg-raised hover:text-content',
  )
}

export function AppShell() {
  const { t } = useI18n()
  useThemeSync()
  const online = useOnline()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)

  return (
    <div className="min-h-screen bg-canvas text-content lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-signal px-4 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>

      <aside className="hidden border-r border-line bg-panel lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="border-b border-line p-5">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-lg"
            aria-label={`${t('common.pwaName')} — ${t('common.home')}`}
          >
            <BrandMark size={40} />
            <span>
              <span className="fh-display block text-lg font-bold leading-none">
                FACTRONICS <span className="text-signal-strong dark:text-signal">HUB</span>
              </span>
              <span className="fh-mono mt-1 block text-[0.58rem] uppercase tracking-technical text-muted">
                {t('common.pwaName')}
              </span>
            </span>
          </Link>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone="signal">F0</Badge>
            <Badge>{t('pwa.statusFoundation')}</Badge>
          </div>
        </div>

        <nav aria-label={t('pwa.a11yNav')} className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {primaryNav.map((item) => {
              const Icon = item.icon
              return (
                <li key={`${item.to}-${item.label}`}>
                  <NavLink to={item.to} end={item.to === '/'} className={navLinkClass}>
                    <Icon size={19} />
                    <span>{t(item.label)}</span>
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="border-t border-line p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted">
              <span
                aria-hidden="true"
                className={cn('h-2 w-2 rounded-full', online ? 'bg-[#1f9d6a]' : 'bg-[#d64545]')}
              />
              {online ? t('pwa.onlineChip') : t('pwa.offlineChip')}
            </span>
            <span className="fh-mono text-[0.65rem] text-muted">v0.1.0</span>
          </div>
          {isSupabaseConfigured ? null : (
            <p className="mt-2 text-[0.68rem] leading-4 text-muted">{t('common.demoMode')}</p>
          )}
          <NavLink
            to="/ajustes"
            className="mt-3 flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-muted hover:bg-raised hover:text-content"
          >
            <SettingsIcon size={18} />
            {t('common.settings')}
          </NavLink>
          <p className="mt-3 text-[0.65rem] leading-4 text-muted">{t('pwa.footer')}</p>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex min-h-16 items-center justify-between gap-3 border-b border-line bg-canvas px-4 sm:px-6 lg:hidden">
          <Link
            to="/"
            className="flex min-h-11 items-center gap-2.5 rounded-md"
            aria-label={`${t('common.pwaName')} — ${t('common.home')}`}
          >
            <BrandMark size={34} />
            <span className="fh-display text-base font-bold leading-none">
              FACTRONICS <span className="text-signal-strong dark:text-signal">HUB</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-11 w-11 items-center justify-center"
              title={online ? t('pwa.onlineChip') : t('pwa.offlineChip')}
            >
              <span
                aria-hidden="true"
                className={cn('h-2.5 w-2.5 rounded-full', online ? 'bg-[#1f9d6a]' : 'bg-[#d64545]')}
              />
              <span className="sr-only">{online ? t('pwa.onlineChip') : t('pwa.offlineChip')}</span>
            </span>
            <ThemeToggle
              theme={theme}
              onToggle={toggleTheme}
              label={t('common.toggleTheme')}
              compact
              labels={{ light: t('common.themeLight'), dark: t('common.themeDark') }}
            />
            <Link
              to="/ajustes"
              aria-label={t('common.settings')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-panel text-content hover:bg-raised"
            >
              <SettingsIcon size={20} />
            </Link>
          </div>
        </header>

        {online ? null : (
          <div
            role="status"
            className="flex flex-wrap items-center gap-2 border-b border-[#e0b562] bg-[#fff8e6] px-4 py-2.5 text-sm text-[#5f3a00] dark:border-[#5c4315] dark:bg-[#201706] dark:text-[#fbd38d] sm:px-6"
          >
            <WifiOffIcon size={17} />
            <span className="font-bold">{t('pwa.offlineChip')}</span>
            <Link to="/offline" className="ml-auto font-semibold underline underline-offset-2">
              {t('pwa.offlineTitle')}
            </Link>
          </div>
        )}

        <main
          id="main"
          className="mx-auto w-full max-w-5xl flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-10"
        >
          <Outlet />
        </main>

        <nav
          aria-label={t('pwa.a11yNav')}
          data-testid="bottom-nav"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-panel pb-[env(safe-area-inset-bottom)] lg:hidden"
        >
          <div className="grid grid-cols-4">
            {bottomNav.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex min-h-14 flex-col items-center justify-center gap-1 px-1 text-[0.65rem] font-semibold',
                      isActive
                        ? 'text-signal-strong dark:text-signal'
                        : 'text-muted hover:text-content',
                    )
                  }
                >
                  <Icon size={21} />
                  <span>{t(item.label)}</span>
                </NavLink>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}
