import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nProvider } from '@factronics/i18n'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AppRoutes } from './App'
import { roadmapFallback } from './lib/roadmap'

function renderApp(path = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: 0 } },
  })
  return render(
    <I18nProvider initialLanguage="es">
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </QueryClientProvider>
    </I18nProvider>,
  )
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify(roadmapFallback), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    ),
  )
})

describe('portal público', () => {
  it('muestra la portada, el roadmap y el botón APK deshabilitado', async () => {
    renderApp()
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Conocimiento técnico que trabaja contigo.',
      }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('progress-summary')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Descargar APK/ })).toBeDisabled()
    expect(screen.getByText('Próximamente')).toBeInTheDocument()
  })

  it('cambia a inglés y actualiza el documento', async () => {
    renderApp()
    await screen.findByRole('heading', { level: 1 })
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Technical knowledge that works with you.',
      }),
    ).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
  })

  it('alterna el tema oscuro', async () => {
    renderApp()
    await screen.findByRole('heading', { level: 1 })
    expect(document.documentElement).not.toHaveClass('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar entre tema claro y oscuro' }))
    expect(document.documentElement).toHaveClass('dark')
  })

  it('muestra la ruta de roadmap con las doce fases', async () => {
    renderApp('/roadmap')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Avance global' })).toBeInTheDocument()
    expect(screen.getAllByText('F0').length).toBeGreaterThan(0)
  })
})
