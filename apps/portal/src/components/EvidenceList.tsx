import { useI18n } from '@factronics/i18n'
import { ExternalLinkIcon } from '@factronics/ui'
import { repoBlobUrl } from '../lib/site'

function hrefFor(item: string): string {
  return /^https?:\/\//i.test(item) ? item : repoBlobUrl(item)
}

export function EvidenceList({ items, emptyLabel }: { items: string[]; emptyLabel: string }) {
  const { t } = useI18n()

  if (items.length === 0) {
    return <p className="mt-2 text-sm text-muted">{emptyLabel}</p>
  }

  return (
    <ul className="mt-2 space-y-1.5">
      {items.map((item) => (
        <li key={item}>
          <a
            href={hrefFor(item)}
            target="_blank"
            rel="noreferrer"
            className="fh-link-underline inline-flex items-start gap-1.5 break-all text-xs text-muted hover:text-content"
            title={t('common.external')}
          >
            <span>{item}</span>
            <ExternalLinkIcon size={12} className="mt-0.5 shrink-0" />
          </a>
        </li>
      ))}
    </ul>
  )
}
