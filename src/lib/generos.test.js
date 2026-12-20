import { describe, expect, it } from 'vitest'
import {
  GENEROS,
  GENERO_INICIAL,
  obtenerGenero,
} from './generos.js'

describe('lib/generos.js — metadatos de géneros', () => {
  it('define los 3 géneros con nombre único, lomo y descripción', () => {
    expect(GENEROS).toHaveLength(3)
    expect(new Set(GENEROS.map((genero) => genero.nombre)).size).toBe(3)

    for (const genero of GENEROS) {
      expect(genero.nombre).toMatch(/\S/)
      expect(genero.lomo).toMatch(/^bg-lomo-/)
      expect(genero.descripcion.length).toBeGreaterThan(20)
    }
  })

  it('el género inicial existe en la lista de géneros', () => {
    expect(GENEROS.map((genero) => genero.nombre)).toContain(GENERO_INICIAL)
  })

  it('obtenerGenero devuelve los metadatos o undefined si no existe', () => {
    expect(obtenerGenero('Ciencia ficción')).toMatchObject({
      nombre: 'Ciencia ficción',
      lomo: 'bg-lomo-azul',
    })
    expect(obtenerGenero('Poesía')).toBeUndefined()
  })
})
