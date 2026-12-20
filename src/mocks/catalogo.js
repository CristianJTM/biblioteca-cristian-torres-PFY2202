/**
 * FUENTE ÚNICA DE VERDAD de "Lecturas para Todos".
 *
 * Solo se guardan datos primarios:
 *   - libros:   copiasTotales (NO copiasDisponibles ni copiasPrestadas)
 *   - usuarios: identidad de cada persona
 *   - prestamos: préstamos activos (usuario + ISBN + fechas)
 *
 * Las copias prestadas, las disponibles y "prestadoA" son SIEMPRE derivados
 * de los préstamos activos. Así no hay campos duplicados que se desincronicen.
 */

export const LIBROS = [
  // ── Realismo mágico (4) ────────────────────────────────────────────────
  {
    isbn: '978-84-01-24283-1',
    titulo: 'La casa de los espíritus',
    autor: 'Isabel Allende',
    genero: 'Realismo mágico',
    copiasTotales: 1,
  },
  {
    isbn: '978-84-376-0494-7',
    titulo: 'Cien años de soledad',
    autor: 'Gabriel García Márquez',
    genero: 'Realismo mágico',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-376-0519-7',
    titulo: 'Pedro Páramo',
    autor: 'Juan Rulfo',
    genero: 'Realismo mágico',
    copiasTotales: 2,
  },
  {
    isbn: '978-0-385-42011-2',
    titulo: 'Como agua para chocolate',
    autor: 'Laura Esquivel',
    genero: 'Realismo mágico',
    copiasTotales: 2,
  },

  // ── Novela policial (4) ────────────────────────────────────────────────
  {
    isbn: '978-84-204-4555-3',
    titulo: 'El nombre de la rosa',
    autor: 'Umberto Eco',
    genero: 'Novela policial',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-206-3907-3',
    titulo: 'Asesinato en el Orient Express',
    autor: 'Agatha Christie',
    genero: 'Novela policial',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-206-7366-4',
    titulo: 'Los crímenes de la calle Morgue',
    autor: 'Edgar Allan Poe',
    genero: 'Novela policial',
    copiasTotales: 1,
  },
  {
    isbn: '978-84-666-6845-8',
    titulo: 'El club de los crímenes de los jueves',
    autor: 'Richard Osman',
    genero: 'Novela policial',
    copiasTotales: 2,
  },

  // ── Ciencia ficción (11): el handler trunca a 10; Solaris queda fuera ──
  {
    isbn: '978-84-450-7370-2',
    titulo: 'Dune',
    autor: 'Frank Herbert',
    genero: 'Ciencia ficción',
    copiasTotales: 3,
  },
  {
    isbn: '978-84-450-7371-9',
    titulo: 'Fundación',
    autor: 'Isaac Asimov',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-9759-117-2',
    titulo: 'Un mundo feliz',
    autor: 'Aldous Huxley',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-9759-118-9',
    titulo: '1984',
    autor: 'George Orwell',
    genero: 'Ciencia ficción',
    copiasTotales: 3,
  },
  {
    isbn: '978-84-450-7372-6',
    titulo: 'Neuromante',
    autor: 'William Gibson',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-450-7373-3',
    titulo: 'Fahrenheit 451',
    autor: 'Ray Bradbury',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-450-7374-0',
    titulo: 'Yo, robot',
    autor: 'Isaac Asimov',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-450-7375-7',
    titulo: 'La mano izquierda de la oscuridad',
    autor: 'Ursula K. Le Guin',
    genero: 'Ciencia ficción',
    copiasTotales: 1,
  },
  {
    isbn: '978-84-450-7376-4',
    titulo: 'Hyperion',
    autor: 'Dan Simmons',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-450-7377-1',
    titulo: '¿Sueñan los androides con ovejas eléctricas?',
    autor: 'Philip K. Dick',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
  {
    isbn: '978-84-450-7378-8',
    titulo: 'Solaris',
    autor: 'Stanisław Lem',
    genero: 'Ciencia ficción',
    copiasTotales: 2,
  },
]

export const USUARIOS = [
  { id: 'ana', nombre: 'Ana Riquelme' },
  { id: 'bruno', nombre: 'Bruno Soto' },
  { id: 'camila', nombre: 'Camila Fuentes' },
  { id: 'diego', nombre: 'Diego Herrera' },
  { id: 'elena', nombre: 'Elena Vargas' },
  { id: 'felipe', nombre: 'Felipe Muñoz' },
  { id: 'gabriela', nombre: 'Gabriela Rojas' },
  { id: 'hector', nombre: 'Héctor Lagos' },
]

/** Préstamos activos: no hay campo "devuelto"; todos están vigentes. */
export const PRESTAMOS = [
  {
    usuarioId: 'ana',
    isbn: '978-84-01-24283-1',
    fechaPrestamo: '2026-11-03',
    fechaDevolucion: '2026-11-17',
  },
  {
    usuarioId: 'ana',
    isbn: '978-84-204-4555-3',
    fechaPrestamo: '2026-11-05',
    fechaDevolucion: '2026-11-19',
  },
  {
    usuarioId: 'bruno',
    isbn: '978-84-450-7370-2',
    fechaPrestamo: '2026-11-10',
    fechaDevolucion: '2026-11-24',
  },
  {
    usuarioId: 'bruno',
    isbn: '978-84-204-4555-3',
    fechaPrestamo: '2026-11-07',
    fechaDevolucion: '2026-11-21',
  },
  {
    usuarioId: 'camila',
    isbn: '978-84-450-7370-2',
    fechaPrestamo: '2026-11-12',
    fechaDevolucion: '2026-11-26',
  },
  {
    usuarioId: 'camila',
    isbn: '978-84-376-0494-7',
    fechaPrestamo: '2026-11-08',
    fechaDevolucion: '2026-11-22',
  },
  {
    usuarioId: 'diego',
    isbn: '978-84-206-3907-3',
    fechaPrestamo: '2026-11-06',
    fechaDevolucion: '2026-11-20',
  },
  {
    usuarioId: 'diego',
    isbn: '978-84-9759-117-2',
    fechaPrestamo: '2026-11-09',
    fechaDevolucion: '2026-11-23',
  },
  {
    usuarioId: 'elena',
    isbn: '978-84-9759-118-9',
    fechaPrestamo: '2026-11-09',
    fechaDevolucion: '2026-11-23',
  },
  {
    usuarioId: 'felipe',
    isbn: '978-0-385-42011-2',
    fechaPrestamo: '2026-11-11',
    fechaDevolucion: '2026-11-25',
  },
  {
    usuarioId: 'felipe',
    isbn: '978-84-450-7373-3',
    fechaPrestamo: '2026-11-13',
    fechaDevolucion: '2026-11-27',
  },
  {
    usuarioId: 'gabriela',
    isbn: '978-84-450-7372-6',
    fechaPrestamo: '2026-11-14',
    fechaDevolucion: '2026-11-28',
  },
  {
    usuarioId: 'gabriela',
    isbn: '978-84-666-6845-8',
    fechaPrestamo: '2026-11-15',
    fechaDevolucion: '2026-11-29',
  },
  {
    usuarioId: 'hector',
    isbn: '978-84-450-7376-4',
    fechaPrestamo: '2026-11-16',
    fechaDevolucion: '2026-11-30',
  },
  {
    usuarioId: 'hector',
    isbn: '978-84-450-7374-0',
    fechaPrestamo: '2026-11-17',
    fechaDevolucion: '2026-12-01',
  },
]

const usuarioPorId = new Map(USUARIOS.map((usuario) => [usuario.id, usuario]))
const libroPorIsbn = new Map(LIBROS.map((libro) => [libro.isbn, libro]))

/** Préstamos activos de una copia concreta (por ISBN). */
function prestamosDeIsbn(isbn) {
  return PRESTAMOS.filter((prestamo) => prestamo.isbn === isbn)
}

/** Copias prestadas = cuántos préstamos activos existen de ese ISBN. */
export function copiasPrestadas(isbn) {
  return prestamosDeIsbn(isbn).length
}

/** Copias disponibles = total de la biblioteca − copias prestadas. */
export function copiasDisponibles(isbn) {
  return libroPorIsbn.get(isbn).copiasTotales - copiasPrestadas(isbn)
}

/** Nombres de quienes tienen actualmente una copia de ese ISBN. */
export function prestadoA(isbn) {
  return prestamosDeIsbn(isbn).map(
    (prestamo) => usuarioPorId.get(prestamo.usuarioId).nombre,
  )
}

/** Libros de un género (sin truncar; el handler aplica el máximo de 10). */
export function librosDeGenero(genero) {
  return LIBROS.filter((libro) => libro.genero === genero)
}

/** Géneros existentes en el catálogo, en orden de aparición. */
export const GENEROS = [...new Set(LIBROS.map((libro) => libro.genero))]

/** Objeto Libro del contrato GraphQL, con copias y usuarios derivados. */
export function construirLibro(libro) {
  return {
    isbn: libro.isbn,
    titulo: libro.titulo,
    autor: libro.autor,
    genero: libro.genero,
    copiasTotales: libro.copiasTotales,
    copiasDisponibles: copiasDisponibles(libro.isbn),
    prestadoA: prestadoA(libro.isbn),
  }
}

/**
 * Respuesta del contrato REST `GET /api/prestamos`: lista plana con el nombre
 * del usuario y los datos mínimos del libro.
 */
export function listarPrestamos() {
  return PRESTAMOS.map((prestamo) => {
    const usuario = usuarioPorId.get(prestamo.usuarioId)
    const libro = libroPorIsbn.get(prestamo.isbn)

    return {
      usuario: usuario.nombre,
      libro: {
        titulo: libro.titulo,
        autor: libro.autor,
        isbn: libro.isbn,
      },
      fechaPrestamo: prestamo.fechaPrestamo,
      fechaDevolucion: prestamo.fechaDevolucion,
    }
  })
}
