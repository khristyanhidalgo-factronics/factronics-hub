import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nProvider } from '@factronics/i18n'
import { render, screen, within } from '@testing-library/react'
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

const completedCount = roadmapFallback.phases.filter(
  (phase) => phase.status === 'completada',
).length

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
    expect(document.title).toContain('Conocimiento técnico que trabaja contigo')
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

  it('alterna el tema oscuro y lo persiste', async () => {
    renderApp()
    await screen.findByRole('heading', { level: 1 })
    expect(document.documentElement).not.toHaveClass('dark')
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar entre tema claro y oscuro' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem('factronics.theme')).toContain('"theme":"dark"')
  })

  it('muestra la ruta de roadmap con las doce fases', async () => {
    renderApp('/roadmap')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Avance global' })).toBeInTheDocument()
    expect(document.querySelectorAll('article[id^="phase-"]')).toHaveLength(12)
  })

  it('filtra por estado, por fase y limpia los filtros', async () => {
    renderApp('/roadmap')
    await screen.findByRole('heading', { level: 1, name: 'Roadmap Factronics Hub' })

    const completedFilter = screen.getByRole('button', { name: /^Completada/ })
    await userEvent.click(completedFilter)
    expect(completedFilter).toHaveAttribute('aria-pressed', 'true')
    expect(document.querySelectorAll('article[id^="phase-"]')).toHaveLength(completedCount)
    expect(
      screen.getByText(`Mostrando ${completedCount} de ${roadmapFallback.phases.length} fases`),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /^Todos los estados/ }))
    await userEvent.selectOptions(screen.getByLabelText('Fase'), 'F1')
    expect(
      screen.getByText(`Mostrando 1 de ${roadmapFallback.phases.length} fases`),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }))
    expect(document.querySelectorAll('article[id^="phase-"]')).toHaveLength(
      roadmapFallback.phases.length,
    )
  })

  it('abre el detalle de una fase y vuelve al roadmap', async () => {
    renderApp('/roadmap/F1')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'F1 — Portal público e identidad',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Migas de pan' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Volver al roadmap/ })).toHaveAttribute(
      'href',
      '/roadmap',
    )
  })

  it('muestra 404 para una fase inexistente', async () => {
    renderApp('/roadmap/F99')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Esta página no existe' }),
    ).toBeInTheDocument()
  })

  it.each([
    ['/historia', 'Historia de Factronics Hub'],
    ['/ecosistema', 'Un ecosistema técnico, módulo por módulo'],
    ['/equipo', 'Equipo en incorporación'],
    ['/novedades', 'Notas de versión'],
    ['/legal', 'Legal y privacidad'],
  ])('renderiza la ruta %s', async (path, heading) => {
    renderApp(path)
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Migas de pan' })).toBeInTheDocument()
  })

  it('muestra el estado vacío honesto del equipo', async () => {
    renderApp('/equipo')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Equipo en incorporación' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Esta sección espera datos reales')).toBeInTheDocument()
    expect(screen.getAllByText(/sin autorización/i).length).toBeGreaterThan(0)
  })

  it('muestra el borrador legal con datos pendientes', async () => {
    renderApp('/legal')
    await screen.findByRole('heading', { level: 1, name: 'Legal y privacidad' })
    expect(screen.getByText('Datos legales pendientes')).toBeInTheDocument()
    expect(screen.getAllByText('PENDIENTE de confirmación')).toHaveLength(5)
    expect(screen.getByText(/no son certificaciones oficiales de Videojet/i)).toBeInTheDocument()
  })

  it('enlaza las notas de versión con CHANGELOG y releases', async () => {
    renderApp('/novedades')
    await screen.findByRole('heading', { level: 1, name: 'Notas de versión' })
    expect(
      screen.getByRole('heading', { level: 3, name: 'F1 — Portal público e identidad' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'F0 — Fundaciones' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /Abrir CHANGELOG/ }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /Leer nota de versión/ })).toHaveLength(2)
  })

  it('navega por teclado y D-pad en la navegación principal', async () => {
    renderApp()
    await screen.findByRole('heading', { level: 1 })
    const nav = screen.getByRole('navigation', { name: 'Navegación principal' })
    const home = within(nav).getByRole('link', { name: 'Inicio' })
    const history = within(nav).getByRole('link', { name: 'Historia' })

    home.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(history).toHaveFocus()
    await userEvent.keyboard('{End}')
    expect(within(nav).getByRole('link', { name: 'Legal' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    expect(home).toHaveFocus()
  })

  it('abre y cierra el menú móvil con teclado', async () => {
    renderApp()
    await screen.findByRole('heading', { level: 1 })

    await userEvent.click(screen.getByRole('button', { name: 'Abrir menú de navegación' }))
    const panel = document.getElementById('portal-mobile-menu')
    expect(panel).not.toBeNull()
    expect(panel).not.toHaveAttribute('hidden')
    expect(within(panel as HTMLElement).getByRole('link', { name: 'Historia' })).toBeVisible()

    await userEvent.keyboard('{Escape}')
    expect(panel).toHaveAttribute('hidden')
    expect(screen.getByRole('button', { name: 'Abrir menú de navegación' })).toHaveFocus()
  })

  it('cambia a inglés en una página interior', async () => {
    renderApp('/historia')
    await screen.findByRole('heading', { level: 1, name: 'Historia de Factronics Hub' })
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(
      screen.getByRole('heading', { level: 1, name: 'Factronics Hub history' }),
    ).toBeInTheDocument()
  })
})
