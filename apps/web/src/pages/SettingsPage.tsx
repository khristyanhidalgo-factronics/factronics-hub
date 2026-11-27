import { useEffect, useState, type FormEvent } from 'react'
import { useI18n } from '@factronics/i18n'
import {
  Alert,
  Button,
  DownloadIcon,
  LanguageSwitch,
  SectionHeading,
  SettingsIcon,
  ThemeToggle,
} from '@factronics/ui'
import { db, getPreference, setPreference } from '../lib/db'
import { useThemeStore } from '../lib/theme'

type MessageTone = 'success' | 'danger'

export function SettingsPage() {
  const { t, lang, setLang } = useI18n()
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const setTheme = useThemeStore((state) => state.setTheme)
  const [deviceName, setDeviceName] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [messageTone, setMessageTone] = useState<MessageTone>('success')
  const [confirmingClear, setConfirmingClear] = useState(false)

  useEffect(() => {
    let cancelled = false
    getPreference('deviceLabel')
      .then((value) => {
        if (!cancelled && value) setDeviceName(value)
      })
      .catch(() => {
        // IndexedDB puede estar bloqueada; la app sigue funcionando sin persistencia.
      })
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    try {
      await setPreference('deviceLabel', deviceName.trim())
      setMessageTone('success')
      setMessage(t('pwa.settingsSaved'))
    } catch {
      setMessageTone('danger')
      setMessage(t('pwa.localDataError'))
    }
  }

  async function handleClearLocalData() {
    try {
      await db.preferences.clear()
      try {
        window.localStorage.removeItem('factronics.lang')
        window.localStorage.removeItem('factronics.theme')
      } catch {
        // Sin localStorage; IndexedDB ya fue limpiada.
      }
      setLang('es')
      setTheme('light')
      setDeviceName('')
      setConfirmingClear(false)
      setMessageTone('success')
      setMessage(t('pwa.localDataCleared'))
    } catch {
      setMessageTone('danger')
      setMessage(t('pwa.localDataError'))
    }
  }

  return (
    <>
      <SectionHeading
        as="h1"
        eyebrow="F0"
        title={t('pwa.settingsTitle')}
        lead={t('pwa.settingsLead')}
      />

      {message ? (
        <div
          aria-live="polite"
          className={
            messageTone === 'success'
              ? 'mt-4 rounded-xl border border-[#a7e3bd] bg-[#dcfce7] p-3 text-sm font-semibold text-[#14532d] dark:border-[#14532d] dark:bg-[#062c1b] dark:text-[#8ce7b1]'
              : 'mt-4 rounded-xl border border-[#f4b4b4] bg-[#fee2e2] p-3 text-sm font-semibold text-[#7f1d1d] dark:border-[#6b1f1f] dark:bg-[#351313] dark:text-[#fca5a5]'
          }
        >
          {message}
        </div>
      ) : null}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-line bg-panel p-5">
          <h2 className="fh-display text-xl font-semibold">{t('pwa.languageTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.languageLead')}</p>
          <LanguageSwitch
            className="mt-4"
            value={lang}
            onChange={setLang}
            label={t('common.language')}
            titles={{ es: t('common.spanish'), en: t('common.english') }}
          />
        </section>

        <section className="rounded-2xl border border-line bg-panel p-5">
          <h2 className="fh-display text-xl font-semibold">{t('pwa.themeTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.themeLead')}</p>
          <ThemeToggle
            className="mt-4"
            theme={theme}
            onToggle={toggleTheme}
            label={t('common.toggleTheme')}
            labels={{ light: t('common.themeLight'), dark: t('common.themeDark') }}
          />
        </section>

        <section className="rounded-2xl border border-line bg-panel p-5 md:col-span-2">
          <h2 className="fh-display text-xl font-semibold">{t('pwa.deviceTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.deviceLead')}</p>
          <form onSubmit={handleSave} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <label htmlFor="device-name" className="text-sm font-semibold">
                {t('pwa.deviceLabel')}
              </label>
              <input
                id="device-name"
                name="deviceName"
                type="text"
                maxLength={60}
                autoComplete="off"
                value={deviceName}
                onChange={(event) => setDeviceName(event.target.value)}
                placeholder={t('pwa.devicePlaceholder')}
                className="mt-1.5 min-h-11 w-full rounded-lg border border-line bg-canvas px-3 text-sm text-content placeholder:text-muted"
              />
            </div>
            <Button type="submit" leadingIcon={<SettingsIcon size={17} />}>
              {t('pwa.deviceSave')}
            </Button>
          </form>
        </section>

        <section className="rounded-2xl border border-line bg-panel p-5">
          <h2 className="fh-display text-xl font-semibold">{t('pwa.localDataTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.localDataLead')}</p>
          {confirmingClear ? (
            <div className="mt-4">
              <Alert tone="danger">{t('pwa.localDataConfirm')}</Alert>
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="danger" onClick={handleClearLocalData}>
                  {t('common.confirm')}
                </Button>
                <Button variant="secondary" onClick={() => setConfirmingClear(false)}>
                  {t('common.cancel')}
                </Button>
              </div>
            </div>
          ) : (
            <Button className="mt-4" variant="secondary" onClick={() => setConfirmingClear(true)}>
              {t('pwa.localDataClear')}
            </Button>
          )}
        </section>

        <section className="rounded-2xl border border-line bg-panel p-5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-raised text-signal-strong dark:text-signal">
            <DownloadIcon size={19} />
          </span>
          <h2 className="fh-display mt-3 text-xl font-semibold">{t('pwa.installTitle')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('pwa.installLead')}</p>
        </section>
      </div>

      <p className="mt-8 text-center text-xs text-muted">{t('pwa.footer')}</p>
    </>
  )
}
