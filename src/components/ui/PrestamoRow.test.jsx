import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PrestamoRow from './PrestamoRow.jsx'

const PRESTAMO = {
  usuario: 'Ana Riquelme',
  libro: {
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    isbn: '978-84-01-24283-1',
  },
  fechaPrestamo: '2026-11-03',
  fechaDevolucion: '2026-11-17',
}

describe('PrestamoRow', () => {
  it('muestra título, autor, ISBN y ambas fechas formateadas', () => {
    render(
      <ul>
        <PrestamoRow prestamo={PRESTAMO} />
      </ul>,
    )

    const fila = screen.getByRole('listitem')

    expect(within(fila).getByText('La casa de los espíritus')).toBeInTheDocument()
    expect(within(fila).getByText('Isabel Allende')).toBeInTheDocument()
    expect(within(fila).getByText('ISBN')).toBeInTheDocument()
    expect(within(fila).getByText('978-84-01-24283-1')).toBeInTheDocument()
    expect(within(fila).getByText('Préstamo')).toBeInTheDocument()
    expect(within(fila).getByText('Devolución')).toBeInTheDocument()
    expect(within(fila).getByText('03-11-2026')).toBeInTheDocument()
    expect(within(fila).getByText('17-11-2026')).toBeInTheDocument()
  })

  it('expone las fechas con <time dateTime> para conservar el valor ISO', () => {
    render(
      <ul>
        <PrestamoRow prestamo={PRESTAMO} />
      </ul>,
    )

    const fila = screen.getByRole('listitem')
    const fechas = fila.querySelectorAll('time')

    expect(fechas).toHaveLength(2)
    expect(fechas[0]).toHaveAttribute('datetime', '2026-11-03')
    expect(fechas[1]).toHaveAttribute('datetime', '2026-11-17')
  })
})
