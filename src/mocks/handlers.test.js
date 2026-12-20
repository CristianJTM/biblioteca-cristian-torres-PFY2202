import { describe, expect, it } from 'vitest'
import { server } from '../test/server.js'
import { handlersErrorCatalogo, handlersErrorPrestamos } from './handlers.js'

const REST_URL = 'http://localhost/api/prestamos'
const GRAPHQL_URL = 'http://localhost/graphql'

const QUERY_CATALOGO = `
  query Catalogo($genero: String!) {
    catalogo(genero: $genero) {
      isbn
      titulo
      autor
      genero
      copiasTotales
      copiasDisponibles
      prestadoA
    }
  }
`

async function pedirCatalogo(genero) {
  const respuesta = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      operationName: 'Catalogo',
      query: QUERY_CATALOGO,
      variables: { genero },
    }),
  })

  return { status: respuesta.status, body: await respuesta.json() }
}

describe('Contrato REST — GET /api/prestamos', () => {
  it('responde 200 con la lista plana de préstamos activos', async () => {
    const respuesta = await fetch(REST_URL)
    const lista = await respuesta.json()

    expect(respuesta.status).toBe(200)
    expect(lista).toHaveLength(15)
    expect(lista[0]).toEqual({
      usuario: 'Ana Riquelme',
      libro: {
        titulo: 'La casa de los espíritus',
        autor: 'Isabel Allende',
        isbn: '978-84-01-24283-1',
      },
      fechaPrestamo: '2026-11-03',
      fechaDevolucion: '2026-11-17',
    })
    expect(Object.keys(lista[0])).toEqual([
      'usuario',
      'libro',
      'fechaPrestamo',
      'fechaDevolucion',
    ])
  })

  it('responde 500 con { error } cuando la página trae ?fail=500', async () => {
    window.history.replaceState({}, '', '/?fail=500')

    try {
      const respuesta = await fetch(REST_URL)
      expect(respuesta.status).toBe(500)
      expect(await respuesta.json()).toEqual({ error: 'Error del servidor' })
    } finally {
      window.history.replaceState({}, '', '/')
    }
  })

  it('los handlers de error E2E devuelven 500 con { error }', async () => {
    server.use(...handlersErrorPrestamos())

    const respuesta = await fetch(REST_URL)
    expect(respuesta.status).toBe(500)
    expect(await respuesta.json()).toEqual({ error: 'Error del servidor' })
  })
})

describe('Contrato GraphQL — query Catalogo(genero)', () => {
  it('devuelve los libros del género con copias y usuarios derivados', async () => {
    const { status, body } = await pedirCatalogo('Realismo mágico')

    expect(status).toBe(200)
    expect(body.errors).toBeUndefined()
    expect(body.data.catalogo).toHaveLength(4)

    const casa = body.data.catalogo.find(
      (libro) => libro.titulo === 'La casa de los espíritus',
    )
    expect(casa).toEqual({
      isbn: '978-84-01-24283-1',
      titulo: 'La casa de los espíritus',
      autor: 'Isabel Allende',
      genero: 'Realismo mágico',
      copiasTotales: 1,
      copiasDisponibles: 0,
      prestadoA: ['Ana Riquelme'],
    })
  })

  it('trunca a máximo 10 libros por género en el handler', async () => {
    const { body } = await pedirCatalogo('Ciencia ficción')
    const titulos = body.data.catalogo.map((libro) => libro.titulo)

    expect(body.data.catalogo).toHaveLength(10)
    expect(titulos).toContain('Dune')
    expect(titulos).not.toContain('Solaris')

    const dune = body.data.catalogo.find((libro) => libro.titulo === 'Dune')
    expect(dune.copiasTotales).toBe(3)
    expect(dune.copiasDisponibles).toBe(1)
    expect(dune.prestadoA).toEqual(['Bruno Soto', 'Camila Fuentes'])
  })

  it('devuelve un array vacío para un género sin libros (no es error)', async () => {
    const { status, body } = await pedirCatalogo('Poesía')

    expect(status).toBe(200)
    expect(body.errors).toBeUndefined()
    expect(body.data.catalogo).toEqual([])
  })

  it('los handlers de error E2E devuelven errors de GraphQL', async () => {
    server.use(...handlersErrorCatalogo())

    const { body } = await pedirCatalogo('Realismo mágico')
    expect(body.data).toBeUndefined()
    expect(body.errors[0].message).toBe(
      'El catálogo no está disponible en este momento.',
    )
  })

  it('un género vacío o ausente devuelve un array vacío sin romper', async () => {
    const { status, body } = await pedirCatalogo(undefined)
    expect(status).toBe(200)
    expect(body.data.catalogo).toEqual([])
  })
})
