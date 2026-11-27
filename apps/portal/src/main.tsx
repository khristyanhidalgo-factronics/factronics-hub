import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nProvider } from '@factronics/i18n'
import { HashRouter } from 'react-router-dom'
import './index.css'
import '@factronics/ui/styles.css'
import App from './App'
import { applyTheme, useThemeStore } from './lib/theme'

applyTheme(useThemeStore.getState().theme)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

const container = document.getElementById('root')
if (!container) {
  throw new Error('No se encontró el contenedor #root')
}

createRoot(container).render(
  <StrictMode>
    <I18nProvider>
      <QueryClientProvider client={queryClient}>
        <HashRouter>
          <App />
        </HashRouter>
      </QueryClientProvider>
    </I18nProvider>
  </StrictMode>,
)
