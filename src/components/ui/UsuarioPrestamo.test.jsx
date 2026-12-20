import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { listarPrestamos } from '../../mocks/catalogo.js'
import UsuarioPrestamo from './UsuarioPrestamo.jsx'

const PRESTAMOS = listarPrestamos()

describe('UsuarioPrestamo', () => {
  it('muestra al usuario, la cantidad y una fila por cada libro prestado', () => {
    const deAna = PRESTAMOS.slice(0, 2)

    render(<UsuarioPrestamo usuario="Ana Riquelme" prestamos={deAna} />)

    const articulo = screen.getByRole('article', {
      name: 'Préstamos de Ana Riquelme',
    })

    expect(
      within(articulo).getByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()
    expect(within(articulo).getByText('2 préstamos')).toBeInTheDocument()

    const lista = within(articulo).getByRole('list', {
      name: 'Libros de Ana Riquelme',
    })
    const filas = within(lista).getAllByRole('listitem')

    expect(filas).toHaveLength(2)
    expect(within(filas[0]).getByText('La casa de los espíritus')).toBeInTheDocument()
    expect(within(filas[1]).getByText('El nombre de la rosa')).toBeInTheDocument()
  })

  it('usa el singular cuando la persona tiene un solo préstamo', () => {
    const deElena = PRESTAMOS.filter(
      (prestamo) => prestamo.usuario === 'Elena Vargas',
    )

    render(<UsuarioPrestamo usuario="Elena Vargas" prestamos={deElena} />)

    expect(screen.getByText('1 préstamo')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })
})
