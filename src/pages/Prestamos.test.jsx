import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { handlersErrorPrestamos } from '../mocks/handlers.js'
import { server } from '../test/server.js'
import { renderWithProviders } from '../test/utils.jsx'
import Prestamos from './Prestamos.jsx'

describe('Prestamos — vista de préstamos activos (REST)', () => {
  it('pasa por loading y muestra los préstamos agrupados por usuario con datos y fechas', async () => {
    renderWithProviders(<Prestamos />)

    expect(
      screen.getByRole('status', { name: 'Cargando los préstamos…' }),
    ).toBeInTheDocument()

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Préstamos activos',
      }),
    ).toBeInTheDocument()

    expect(await screen.findAllByRole('article')).toHaveLength(8)
    expect(
      screen.getByText(/15 préstamos activos a cargo de 8 personas/),
    ).toBeInTheDocument()

    const deAna = screen.getByRole('article', {
      name: 'Préstamos de Ana Riquelme',
    })
    expect(
      within(deAna).getByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()
    expect(within(deAna).getByText('2 préstamos')).toBeInTheDocument()

    const filas = within(deAna).getAllByRole('listitem')
    expect(filas).toHaveLength(2)

    expect(
      within(filas[0]).getByText('La casa de los espíritus'),
    ).toBeInTheDocument()
    expect(within(filas[0]).getByText('Isabel Allende')).toBeInTheDocument()
    expect(within(filas[0]).getByText('978-84-01-24283-1')).toBeInTheDocument()
    expect(within(filas[0]).getByText('03-11-2026')).toBeInTheDocument()
    expect(within(filas[0]).getByText('17-11-2026')).toBeInTheDocument()

    expect(within(filas[1]).getByText('El nombre de la rosa')).toBeInTheDocument()
    expect(within(filas[1]).getByText('Umberto Eco')).toBeInTheDocument()
    expect(within(filas[1]).getByText('05-11-2026')).toBeInTheDocument()
    expect(within(filas[1]).getByText('19-11-2026')).toBeInTheDocument()

    const deElena = screen.getByRole('article', {
      name: 'Préstamos de Elena Vargas',
    })
    expect(within(deElena).getByText('1 préstamo')).toBeInTheDocument()
  })

  it('muestra el error de la API y se recupera al pulsar Reintentar', async () => {
    const usuario = userEvent.setup()
    server.use(...handlersErrorPrestamos())

    renderWithProviders(<Prestamos />)

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar los préstamos.')
    expect(alerta).toHaveTextContent('Error del servidor')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()

    server.resetHandlers()
    await usuario.click(
      within(alerta).getByRole('button', { name: 'Reintentar' }),
    )

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(8)
  })

  it('muestra el estado vacío cuando la API no devuelve préstamos', async () => {
    server.use(http.get('*/api/prestamos', () => HttpResponse.json([])))

    renderWithProviders(<Prestamos />)

    expect(
      await screen.findByText('No hay préstamos activos en este momento.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
