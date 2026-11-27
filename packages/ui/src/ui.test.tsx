import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { ProgressBar } from './ProgressBar'
import { ThemeToggle } from './ThemeToggle'

describe('Button', () => {
  it('ejecuta la acción y expone el estado deshabilitado', async () => {
    const onClick = vi.fn()
    const { rerender } = render(<Button onClick={onClick}>Ejecutar</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Ejecutar' }))
    expect(onClick).toHaveBeenCalledTimes(1)

    rerender(
      <Button onClick={onClick} disabled>
        Ejecutar
      </Button>,
    )
    expect(screen.getByRole('button', { name: 'Ejecutar' })).toBeDisabled()
  })
})

describe('ProgressBar', () => {
  it('expone el valor accesible y limita el rango', () => {
    render(<ProgressBar value={140} label="Avance" />)
    expect(screen.getByRole('progressbar', { name: 'Avance' })).toHaveAttribute(
      'aria-valuenow',
      '100',
    )
  })
})

describe('ThemeToggle', () => {
  it('anuncia el cambio de tema', async () => {
    const onToggle = vi.fn()
    render(
      <ThemeToggle theme="dark" onToggle={onToggle} label="Cambiar entre tema claro y oscuro" />,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Cambiar entre tema claro y oscuro' }))
    expect(onToggle).toHaveBeenCalledTimes(1)
  })
})
