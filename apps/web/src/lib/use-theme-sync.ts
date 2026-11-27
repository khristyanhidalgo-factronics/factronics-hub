import { useEffect } from 'react'
import { applyTheme, useThemeStore } from './theme'

export function useThemeSync(): void {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])
}
