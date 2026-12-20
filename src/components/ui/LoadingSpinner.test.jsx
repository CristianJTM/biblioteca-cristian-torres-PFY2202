import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import LoadingSpinner from './LoadingSpinner.jsx'

describe('LoadingSpinner', () => {
  it('anuncia la carga con role status, aria-live y nombre accesible', () => {
    const { container } = render(
      <LoadingSpinner mensaje="Cargando los préstamos…" />,
    )

    const estado = screen.getByRole('status', {
      name: 'Cargando los préstamos…',
    })

    expect(estado).toHaveAttribute('aria-live', 'polite')
    expect(estado).toHaveTextContent('Cargando los préstamos…')
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull()
  })

  it('usa un mensaje por defecto si no se pasa uno', () => {
    render(<LoadingSpinner />)

    expect(
      screen.getByRole('status', { name: 'Cargando el contenido…' }),
    ).toBeInTheDocument()
  })
})
