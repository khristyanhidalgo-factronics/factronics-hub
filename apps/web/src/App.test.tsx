import { I18nProvider } from '@factronics/i18n'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from './App'
import { getPreference } from './lib/db'

function renderApp(path = '/') {
  return render(
    <I18nProvider initialLanguage="es">
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </I18nProvider>,
  )
}

describe('PWA Factronics Hub Técnico', () => {
  it('muestra el shell, la licencia en F2 y los módulos', async () => {
    renderApp()
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Tu taller, sin fricción.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Activar licencia/ })).toBeDisabled()
    expect(screen.getAllByText('Factronics VJ Consumo').length).toBeGreaterThan(0)
    expect(screen.getByTestId('bottom-nav')).toBeInTheDocument()
  })

  it('abre un módulo en construcción sin inventar datos', async () => {
    renderApp('/calculadora')
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Factronics VJ Consumo' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/se construye en F3/)).toBeInTheDocument()
  })

  it('guarda el nombre del dispositivo en Dexie', async () => {
    renderApp('/ajustes')
    const input = await screen.findByLabelText('Nombre')
    await userEvent.type(input, 'Taller Caracas')
    await userEvent.click(screen.getByRole('button', { name: /Guardar nombre/ }))
    expect(await screen.findByText('Preferencia guardada.')).toBeInTheDocument()
    await waitFor(async () => {
      expect(await getPreference('deviceLabel')).toBe('Taller Caracas')
    })
  })

  it('cambia de idioma en ajustes', async () => {
    renderApp('/ajustes')
    await screen.findByRole('heading', { level: 1, name: 'Ajustes' })
    await userEvent.click(screen.getByRole('button', { name: 'English' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Settings' })).toBeInTheDocument()
  })
})
