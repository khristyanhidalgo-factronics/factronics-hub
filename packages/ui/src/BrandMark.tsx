import { cn } from './cn'

export function BrandMark({
  size = 40,
  title,
  className,
}: {
  size?: number
  title?: string
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      focusable="false"
      className={cn('shrink-0 rounded-[22%]', className)}
    >
      {title ? <title>{title}</title> : null}
      <rect width="48" height="48" rx="11" fill="#0A1220" />
      <path d="M13 11h23v6.5H20.5v5.2h13V29h-13v8H13V11Z" fill="#F5A524" />
      <path d="M35 40H13v-3h22v3Z" fill="#F5A524" fillOpacity="0.35" />
    </svg>
  )
}
