import { act, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useDispatch, useSelector } from 'react-redux'
import { describe, expect, it } from 'vitest'
import {
  selectGeneroSeleccionado,
  setGenero,
} from '../store/generoSlice.js'
import { crearStore } from '../store/index.js'
import { renderWithProviders } from './utils.jsx'

/** Componente sonda: lee el género con useSelector y lo cambia con useDispatch. */
function SondaGenero() {
  const genero = useSelector(selectGeneroSeleccionado)
  const dispatch = useDispatch()

  return (
    <div>
      <p>Género activo: {genero}</p>
      <button
        type="button"
        onClick={() => dispatch(setGenero('Ciencia ficción'))}
      >
        Cambiar a ciencia ficción
      </button>
    </div>
  )
}

describe('renderWithProviders — Provider de Redux real con store nuevo por test', () => {
  it('monta con el estado inicial y refleja los cambios de useDispatch', async () => {
    const usuario = userEvent.setup()
    const { store } = renderWithProviders(<SondaGenero />)

    expect(screen.getByText('Género activo: Realismo mágico')).toBeInTheDocument()
    expect(store.getState().genero.generoSeleccionado).toBe('Realismo mágico')

    await usuario.click(
      screen.getByRole('button', { name: 'Cambiar a ciencia ficción' }),
    )

    expect(
      screen.getByText('Género activo: Ciencia ficción'),
    ).toBeInTheDocument()
    expect(store.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
  })

  it('el test siguiente recibe un store limpio (sin fuga del estado anterior)', () => {
    const { store } = renderWithProviders(<SondaGenero />)

    // El test anterior despachó 'Ciencia ficción'; este debe arrancar limpio.
    expect(store.getState().genero.generoSeleccionado).toBe('Realismo mágico')
    expect(screen.getByText('Género activo: Realismo mágico')).toBeInTheDocument()
  })

  it('dos renders dentro del mismo test usan stores distintos e independientes', () => {
    const primera = renderWithProviders(<SondaGenero />)
    const segunda = renderWithProviders(<SondaGenero />)

    expect(primera.store).not.toBe(segunda.store)

    act(() => {
      primera.store.dispatch(setGenero('Novela policial'))
    })

    expect(primera.store.getState().genero.generoSeleccionado).toBe(
      'Novela policial',
    )
    expect(segunda.store.getState().genero.generoSeleccionado).toBe(
      'Realismo mágico',
    )
  })

  it('permite inyectar un store propio con preloadedState', () => {
    const tienda = crearStore({
      genero: { generoSeleccionado: 'Novela policial' },
    })

    renderWithProviders(<SondaGenero />, { store: tienda })

    expect(
      screen.getByText('Género activo: Novela policial'),
    ).toBeInTheDocument()
    expect(tienda.getState().genero.generoSeleccionado).toBe('Novela policial')
  })
})
