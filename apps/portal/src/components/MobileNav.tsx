import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react'
import { useI18n } from '@factronics/i18n'
import { ExternalLinkIcon } from '@factronics/ui'
import { getPlatformUrl } from '../lib/platform-url'
import { NavLinks } from './NavLinks'

export function MobileNav({
  open,
  onClose,
  triggerRef,
}: {
  open: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}) {
  const { t } = useI18n()
  const panelRef = useRef<HTMLDivElement>(null)
  const platformUrl = getPlatformUrl()

  useEffect(() => {
    if (!open) return
    panelRef.current?.querySelector<HTMLAnchorElement>('a[href]')?.focus()
  }, [open])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape') return
    event.preventDefault()
    onClose()
    triggerRef.current?.focus()
  }

  return (
    <div
      id="portal-mobile-menu"
      ref={panelRef}
      hidden={!open}
      onKeyDown={handleKeyDown}
      className="border-t border-line bg-panel xl:hidden"
    >
      <div className="mx-auto max-w-shell px-4 py-4 sm:px-6">
        <NavLinks layout="mobile" onNavigate={onClose} />
        <div className="mt-3 border-t border-line pt-3">
          <a
            href={platformUrl}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="inline-flex min-h-12 items-center gap-2 rounded-md px-3 text-base font-semibold text-muted hover:bg-raised hover:text-content"
          >
            {t('nav.platform')}
            <ExternalLinkIcon size={16} />
          </a>
        </div>
      </div>
    </div>
  )
}
