import { Suspense, useEffect, useRef, useState, type MouseEvent } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useI18n } from '@factronics/i18n'
import {
  BrandMark,
  CloseIcon,
  ExternalLinkIcon,
  LanguageSwitch,
  MenuIcon,
  ThemeToggle,
} from '@factronics/ui'
import { getPlatformUrl } from '../lib/platform-url'
import { useThemeStore } from '../lib/theme'
import { useThemeSync } from '../lib/use-theme-sync'
import { MobileNav } from './MobileNav'
import { NavLinks } from './NavLinks'
import { SiteFooter } from './SiteFooter'

export function Layout() {
  const { t, lang, setLang } = useI18n()
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstRender = useRef(true)
  useThemeSync()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const platformUrl = getPlatformUrl()

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])

  function skipToMain(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const main = document.getElementById('main')
    main?.focus()
    main?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-content">
      <a
        href="#main"
        onClick={skipToMain}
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

          <NavLinks layout="desktop" />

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
              className="hidden min-h-11 items-center gap-2 rounded-lg bg-signal px-4 text-sm font-bold text-ink transition-colors hover:bg-[#ffb844] 2xl:inline-flex"
            >
              {t('portal.ctaPlatform')}
              <ExternalLinkIcon size={15} />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="portal-mobile-menu"
              aria-label={menuOpen ? t('common.closeMenu') : t('common.openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-panel text-content transition-colors hover:bg-raised xl:hidden"
            >
              {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>

        <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} triggerRef={menuButtonRef} />
      </header>

      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense
          fallback={
            <div
              role="status"
              className="mx-auto max-w-shell px-4 py-16 text-sm font-semibold text-muted sm:px-6 lg:px-8"
            >
              {t('common.loading')}
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  )
}
