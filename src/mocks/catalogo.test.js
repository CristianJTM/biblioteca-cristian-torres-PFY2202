import { describe, expect, it } from 'vitest'
import {
  GENEROS,
  LIBROS,
  PRESTAMOS,
  USUARIOS,
  construirLibro,
  copiasDisponibles,
  copiasPrestadas,
  librosDeGenero,
  listarPrestamos,
  prestadoA,
} from './catalogo.js'

const porTitulo = (titulo) => LIBROS.find((libro) => libro.titulo === titulo)

describe('catalogo.js — fuente única de datos', () => {
  it('tiene 19 libros en 3 géneros, 8 usuarios y 15 préstamos activos', () => {
    expect(LIBROS).toHaveLength(19)
    expect(new Set(LIBROS.map((libro) => libro.isbn)).size).toBe(19)
    expect(GENEROS).toEqual([
      'Realismo mágico',
      'Novela policial',
      'Ciencia ficción',
    ])
    expect(USUARIOS).toHaveLength(8)
    expect(PRESTAMOS).toHaveLength(15)
  })

  it('cada préstamo referencia un usuario y un libro existentes', () => {
    const ids = new Set(USUARIOS.map((usuario) => usuario.id))
    const isbns = new Set(LIBROS.map((libro) => libro.isbn))

    for (const prestamo of PRESTAMOS) {
      expect(ids.has(prestamo.usuarioId)).toBe(true)
      expect(isbns.has(prestamo.isbn)).toBe(true)
      expect(prestamo.fechaPrestamo).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(prestamo.fechaDevolucion).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('deriva copias prestadas y disponibles sin superar las copias totales', () => {
    for (const libro of LIBROS) {
      const prestadas = copiasPrestadas(libro.isbn)
      const disponibles = copiasDisponibles(libro.isbn)

      expect(prestadas).toBeGreaterThanOrEqual(0)
      expect(disponibles).toBeGreaterThanOrEqual(0)
      expect(prestadas + disponibles).toBe(libro.copiasTotales)
      expect(prestadoA(libro.isbn)).toHaveLength(prestadas)
    }
  })

  it('calcula los casos clave del contrato', () => {
    expect(porTitulo('La casa de los espíritus').copiasTotales).toBe(1)
    expect(copiasPrestadas('978-84-01-24283-1')).toBe(1)
    expect(copiasDisponibles('978-84-01-24283-1')).toBe(0)
    expect(prestadoA('978-84-01-24283-1')).toEqual(['Ana Riquelme'])

    expect(copiasTotalesDe('Dune')).toBe(3)
    expect(copiasDisponibles('978-84-450-7370-2')).toBe(1)
    expect(prestadoA('978-84-450-7370-2')).toEqual([
      'Bruno Soto',
      'Camila Fuentes',
    ])

    expect(prestadoA('978-84-376-0519-7')).toEqual([])
    expect(copiasDisponibles('978-84-376-0519-7')).toBe(2)

    expect(prestadoA('978-84-204-4555-3')).toEqual([
      'Ana Riquelme',
      'Bruno Soto',
    ])
    expect(copiasDisponibles('978-84-204-4555-3')).toBe(0)
  })

  it('librosDeGenero devuelve todos los libros del género (sin truncar)', () => {
    expect(librosDeGenero('Realismo mágico')).toHaveLength(4)
    expect(librosDeGenero('Novela policial')).toHaveLength(4)
    expect(librosDeGenero('Ciencia ficción')).toHaveLength(11)
    expect(librosDeGenero('Poesía')).toEqual([])
  })

  it('construirLibro arma el objeto GraphQL con campos derivados', () => {
    expect(construirLibro(porTitulo('Dune'))).toEqual({
      isbn: '978-84-450-7370-2',
      titulo: 'Dune',
      autor: 'Frank Herbert',
      genero: 'Ciencia ficción',
      copiasTotales: 3,
      copiasDisponibles: 1,
      prestadoA: ['Bruno Soto', 'Camila Fuentes'],
    })
  })

  it('listarPrestamos arma la lista plana del contrato REST', () => {
    const lista = listarPrestamos()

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
    expect(lista[1]).toMatchObject({
      usuario: 'Ana Riquelme',
      libro: { titulo: 'El nombre de la rosa', autor: 'Umberto Eco' },
      fechaPrestamo: '2026-11-05',
      fechaDevolucion: '2026-11-19',
    })
  })
})

function copiasTotalesDe(titulo) {
  return porTitulo(titulo).copiasTotales
}
