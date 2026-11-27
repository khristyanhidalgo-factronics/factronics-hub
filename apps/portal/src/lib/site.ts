export const REPO_URL = 'https://github.com/khristyanhidalgo-factronics/factronics-hub'
export const CONTACT_EMAIL = 'khristyan.hidalgo@factronics.com.ve'

export function repoBlobUrl(path: string): string {
  return `${REPO_URL}/blob/main/${path.replace(/^\/+/, '')}`
}

export function repoTreeUrl(path: string): string {
  return `${REPO_URL}/tree/main/${path.replace(/^\/+/, '')}`
}

export function releaseTagUrl(tag: string): string {
  return `${REPO_URL}/releases/tag/${tag}`
}

export const CHANGELOG_URL = repoBlobUrl('CHANGELOG.md')
export const RELEASES_URL = repoTreeUrl('docs/releases')
