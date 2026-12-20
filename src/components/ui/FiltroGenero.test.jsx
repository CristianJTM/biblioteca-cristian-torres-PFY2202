import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { crearStore } from '../../store/index.js'
import { renderWithProviders } from '../../test/utils.jsx'
import FiltroGenero from './FiltroGenero.jsx'

describe('FiltroGenero — conectado a Redux (useSelector + useDispatch)', () => {
  it('lee el género activo del store y marca el botón con aria-pressed', () => {
    renderWithProviders(<FiltroGenero />)

    const grupo = screen.getByRole('group', {
      name: 'Filtrar catálogo por género',
    })
    expect(within(grupo).getAllByRole('button')).toHaveLength(3)

    expect(
      screen.getByRole('button', { name: 'Realismo mágico' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    ).toHaveAttribute('aria-pressed', 'false')
    expect(
      screen.getByRole('button', { name: 'Novela policial' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('respeta un store precargado con otro género', () => {
    const tienda = crearStore({
      genero: { generoSeleccionado: 'Novela policial' },
    })

    renderWithProviders(<FiltroGenero />, { store: tienda })

    expect(
      screen.getByRole('button', { name: 'Novela policial' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Realismo mágico' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('al pulsar un género despacha setGenero al store real y actualiza la UI', async () => {
    const usuario = userEvent.setup()
    const { store } = renderWithProviders(<FiltroGenero />)

    expect(store.getState().genero.generoSeleccionado).toBe('Realismo mágico')

    await usuario.click(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    )

    expect(store.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
    expect(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Realismo mágico' }),
    ).toHaveAttribute('aria-pressed', 'false')

    await usuario.click(
      screen.getByRole('button', { name: 'Novela policial' }),
    )

    expect(store.getState().genero.generoSeleccionado).toBe('Novela policial')
    expect(
      screen.getByRole('button', { name: 'Novela policial' }),
    ).toHaveAttribute('aria-pressed', 'true')
    expect(
      screen.getByRole('button', { name: 'Ciencia ficción' }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  it('todos los botones son type="button" para no enviar formularios', () => {
    renderWithProviders(<FiltroGenero />)

    for (const boton of screen.getAllByRole('button')) {
      expect(boton).toHaveAttribute('type', 'button')
    }
  })
})
