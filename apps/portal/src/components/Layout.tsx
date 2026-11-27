import { Link, NavLink, Outlet } from 'react-router-dom'
import { useI18n, type MessageKey } from '@factronics/i18n'
import { BrandMark, ExternalLinkIcon, LanguageSwitch, ThemeToggle, cn } from '@factronics/ui'
import { getPlatformUrl } from '../lib/platform-url'
import { useThemeStore } from '../lib/theme'
import { useThemeSync } from '../lib/use-theme-sync'
import { SiteFooter } from './SiteFooter'

const navItems: Array<{ to: string; label: MessageKey }> = [
  { to: '/', label: 'nav.home' },
  { to: '/roadmap', label: 'nav.roadmap' },
  { to: '/legal', label: 'nav.legal' },
]

function navClass({ isActive }: { isActive: boolean }) {
  return cn(
    'inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold transition-colors',
    isActive ? 'text-content' : 'text-muted hover:text-content',
  )
}

export function Layout() {
  const { t, lang, setLang } = useI18n()
  useThemeSync()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const platformUrl = getPlatformUrl()

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-content">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-signal px-4 py-3 font-bold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
      >
        {t('common.skipToContent')}
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-canvas">
        <div className="mx-auto flex min-h-16 max-w-shell items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex min-h-11 items-center gap-3 rounded-md"
            aria-label={`${t('common.appName')} — ${t('nav.home')}`}
          >
            <BrandMark size={38} />
            <span className="hidden sm:block">
              <span className="fh-display block text-lg font-bold leading-none tracking-tight">
                FACTRONICS <span className="text-signal-strong dark:text-signal">HUB</span>
              </span>
              <span className="fh-mono mt-1 block text-[0.58rem] uppercase tracking-technical text-muted">
                {t('common.distributor')}
              </span>
            </span>
          </Link>

          <nav aria-label={t('common.mainNav')} className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navClass}>
                {t(item.label)}
              </NavLink>
            ))}
            <a
              href={platformUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-muted transition-colors hover:text-content"
            >
              {t('nav.platform')}
              <ExternalLinkIcon size={14} />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch
              value={lang}
              onChange={setLang}
              label={t('common.language')}
              titles={{ es: t('common.spanish'), en: t('common.english') }}
            />
            <ThemeToggle
              theme={theme}
              onToggle={toggleTheme}
              label={t('common.toggleTheme')}
              compact
              labels={{ light: t('common.themeLight'), dark: t('common.themeDark') }}
            />
            <a
              href={platformUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink transition-colors hover:bg-[#ffb844] lg:inline-flex"
            >
              {t('portal.ctaPlatform')}
              <ExternalLinkIcon size={15} />
            </a>
          </div>
        </div>

        <div className="border-t border-line md:hidden">
          <nav
            aria-label={t('common.mainNav')}
            className="mx-auto flex max-w-shell items-center gap-1 overflow-x-auto px-4 py-1"
          >
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navClass}>
                {t(item.label)}
              </NavLink>
            ))}
            <a
              href={platformUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md px-2 text-sm font-semibold text-muted"
            >
              {t('nav.platform')}
              <ExternalLinkIcon size={14} />
            </a>
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <SiteFooter />
    </div>
  )
}
