import { describe, expect, it } from 'vitest'
import { crearStore, store } from './index.js'
import { setGenero } from './generoSlice.js'

describe('store/index.js — configureStore de Redux Toolkit', () => {
  it('el singleton arranca con el reducer genero en su estado inicial', () => {
    expect(store.getState()).toEqual({
      genero: { generoSeleccionado: 'Realismo mágico' },
    })
  })

  it('crearStore() arranca con el estado inicial y despacha setGenero', () => {
    const tienda = crearStore()

    expect(tienda.getState()).toEqual({
      genero: { generoSeleccionado: 'Realismo mágico' },
    })

    tienda.dispatch(setGenero('Ciencia ficción'))

    expect(tienda.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
  })

  it('acepta preloadedState para arrancar con otro género', () => {
    const tienda = crearStore({
      genero: { generoSeleccionado: 'Novela policial' },
    })

    expect(tienda.getState().genero.generoSeleccionado).toBe('Novela policial')
  })

  it('dos stores creados por separado no comparten estado', () => {
    const primera = crearStore()
    const segunda = crearStore()

    primera.dispatch(setGenero('Ciencia ficción'))

    expect(primera.getState().genero.generoSeleccionado).toBe('Ciencia ficción')
    expect(segunda.getState().genero.generoSeleccionado).toBe('Realismo mágico')
    expect(primera).not.toBe(segunda)
  })
})
