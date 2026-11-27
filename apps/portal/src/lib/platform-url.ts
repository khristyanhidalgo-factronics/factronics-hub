export function getPlatformUrl(): string {
  const override = import.meta.env.VITE_PWA_URL
  if (override) return override
  if (import.meta.env.DEV) return 'http://localhost:5174/'
  return `${import.meta.env.BASE_URL}tecnico/`
}
