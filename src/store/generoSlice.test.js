import { describe, expect, it } from 'vitest'
import { GENERO_INICIAL } from '../lib/generos.js'
import {
  estadoInicial,
  generoReducer,
  selectGeneroSeleccionado,
  setGenero,
} from './generoSlice.js'

/**
 * Tests de reducer puro: SIN Provider, SIN store, SIN React.
 * El reducer es una función `(state, action) => state`.
 */
describe('generoSlice — reducer puro (sin Provider)', () => {
  it('arranca con "Realismo mágico" como género seleccionado', () => {
    expect(GENERO_INICIAL).toBe('Realismo mágico')
    expect(estadoInicial).toEqual({ generoSeleccionado: 'Realismo mágico' })
    expect(generoReducer(undefined, { type: '@@INIT' })).toEqual(estadoInicial)
  })

  it('setGenero actualiza generoSeleccionado', () => {
    const estado = generoReducer(
      estadoInicial,
      setGenero('Ciencia ficción'),
    )

    expect(estado).toEqual({ generoSeleccionado: 'Ciencia ficción' })
  })

  it('no muta el estado anterior (Immer devuelve un objeto nuevo)', () => {
    const anterior = { generoSeleccionado: 'Realismo mágico' }

    const siguiente = generoReducer(anterior, setGenero('Novela policial'))

    expect(anterior.generoSeleccionado).toBe('Realismo mágico')
    expect(siguiente).not.toBe(anterior)
    expect(siguiente.generoSeleccionado).toBe('Novela policial')
  })

  it('permite cambiar el género varias veces seguidas', () => {
    let estado = generoReducer(estadoInicial, setGenero('Ciencia ficción'))
    estado = generoReducer(estado, setGenero('Novela policial'))
    estado = generoReducer(estado, setGenero('Realismo mágico'))

    expect(estado.generoSeleccionado).toBe('Realismo mágico')
  })

  it('ignora una acción desconocida y devuelve el mismo estado', () => {
    const anterior = { generoSeleccionado: 'Ciencia ficción' }

    const siguiente = generoReducer(anterior, { type: 'otroSlice/accion' })

    expect(siguiente).toBe(anterior)
  })

  it('setGenero acepta cualquier género como payload', () => {
    const accion = setGenero('Poesía')

    expect(accion.type).toBe('genero/setGenero')
    expect(accion.payload).toBe('Poesía')
    expect(generoReducer(estadoInicial, accion).generoSeleccionado).toBe(
      'Poesía',
    )
  })

  it('selectGeneroSeleccionado lee state.genero.generoSeleccionado', () => {
    const rootState = {
      genero: { generoSeleccionado: 'Ciencia ficción' },
      otro: { noImporta: true },
    }

    expect(selectGeneroSeleccionado(rootState)).toBe('Ciencia ficción')
  })
})
