import { act, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'
import { handlersErrorCatalogo } from '../mocks/handlers.js'
import { setGenero } from '../store/generoSlice.js'
import { crearStore } from '../store/index.js'
import { server } from '../test/server.js'
import { renderWithProviders } from '../test/utils.jsx'
import Catalogo from './Catalogo.jsx'

describe('Catalogo — vista GraphQL filtrada por género (Redux + Apollo)', () => {
  it('pasa por loading y muestra los libros del género inicial con copias y usuarios', async () => {
    renderWithProviders(<Catalogo />)

    expect(
      screen.getByRole('status', { name: 'Cargando el catálogo…' }),
    ).toBeInTheDocument()

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Catálogo por género',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Realismo mágico',
      }),
    ).toBeInTheDocument()

    expect(screen.getByText('4 libros en este género')).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(4)

    const casa = screen.getByRole('article', {
      name: 'La casa de los espíritus',
    })
    expect(
      within(casa).getByText('1 de 1 copia prestada'),
    ).toBeInTheDocument()
    expect(within(casa).getByText('0 disponibles')).toBeInTheDocument()

    const personas = within(casa).getByRole('list', {
      name: 'Personas con copias prestadas de La casa de los espíritus',
    })
    expect(within(personas).getByText('Ana Riquelme')).toBeInTheDocument()

    expect(
      screen.queryByRole('article', { name: 'Dune' }),
    ).not.toBeInTheDocument()
  })

  it('toma el género inicial de Redux y reacciona a un dispatch externo del store', async () => {
    const tienda = crearStore({
      genero: { generoSeleccionado: 'Novela policial' },
    })

    renderWithProviders(<Catalogo />, { store: tienda })

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Novela policial',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('4 libros en este género')).toBeInTheDocument()
    expect(
      screen.getByRole('article', { name: 'El nombre de la rosa' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('article', { name: 'La casa de los espíritus' }),
    ).not.toBeInTheDocument()

    // Si Catalogo usara un useState local, este dispatch externo no dispararía
    // una consulta nueva ni cambiaría la lista.
    act(() => {
      tienda.dispatch(setGenero('Ciencia ficción'))
    })

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Ciencia ficción',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByText('10 libros en este género'),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(10)

    const dune = screen.getByRole('article', { name: 'Dune' })
    expect(
      within(dune).getByText('2 de 3 copias prestadas'),
    ).toBeInTheDocument()
    expect(within(dune).getByText('1 disponible')).toBeInTheDocument()

    const personas = within(dune).getByRole('list', {
      name: 'Personas con copias prestadas de Dune',
    })
    expect(within(personas).getByText('Bruno Soto')).toBeInTheDocument()
    expect(within(personas).getByText('Camila Fuentes')).toBeInTheDocument()

    expect(
      screen.queryByRole('article', { name: 'Solaris' }),
    ).not.toBeInTheDocument()
    expect(tienda.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
  })

  it('envía a useQuery la variable genero leída de Redux y la actualiza al cambiar el store', async () => {
    const variablesVistas = []

    server.use(
      graphql.query('Catalogo', ({ variables }) => {
        variablesVistas.push(variables)
        return HttpResponse.json({ data: { catalogo: [] } })
      }),
    )

    const tienda = crearStore({
      genero: { generoSeleccionado: 'Novela policial' },
    })

    renderWithProviders(<Catalogo />, { store: tienda })

    await waitFor(() =>
      expect(variablesVistas).toContainEqual({ genero: 'Novela policial' }),
    )

    act(() => {
      tienda.dispatch(setGenero('Ciencia ficción'))
    })

    await waitFor(() =>
      expect(variablesVistas).toContainEqual({ genero: 'Ciencia ficción' }),
    )

    expect(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('al elegir un género en FiltroGenero cambia Redux y Catalogo consulta ese género', async () => {
    const usuario = userEvent.setup()
    const { store } = renderWithProviders(<Catalogo />)

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Realismo mágico',
      }),
    ).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(4)

    await usuario.click(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    )

    expect(store.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Ciencia ficción',
      }),
    ).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(10)
    expect(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.queryByRole('article', { name: 'La casa de los espíritus' }),
    ).not.toBeInTheDocument()

    await usuario.click(
      screen.getByRole('button', { name: 'Novela policial' }),
    )

    expect(store.getState().genero.generoSeleccionado).toBe('Novela policial')
    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Novela policial',
      }),
    ).toBeInTheDocument()
    expect(await screen.findAllByRole('article')).toHaveLength(4)
    expect(
      screen.getByRole('article', { name: 'El nombre de la rosa' }),
    ).toBeInTheDocument()
  })

  it('muestra el estado vacío cuando el género no tiene libros', async () => {
    const tienda = crearStore({
      genero: { generoSeleccionado: 'Poesía' },
    })

    renderWithProviders(<Catalogo />, { store: tienda })

    expect(
      await screen.findByText('No hay libros en este género todavía.'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('muestra el error GraphQL y se recupera al pulsar Reintentar', async () => {
    const usuario = userEvent.setup()
    server.use(...handlersErrorCatalogo())

    renderWithProviders(<Catalogo />)

    const alerta = await screen.findByRole('alert')
    expect(alerta).toHaveTextContent('No pudimos cargar el catálogo.')
    expect(alerta).toHaveTextContent(
      'El catálogo no está disponible en este momento.',
    )
    expect(screen.queryByRole('article')).not.toBeInTheDocument()

    server.resetHandlers()
    await usuario.click(
      within(alerta).getByRole('button', { name: 'Reintentar' }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Realismo mágico',
      }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(4)
  })
})
