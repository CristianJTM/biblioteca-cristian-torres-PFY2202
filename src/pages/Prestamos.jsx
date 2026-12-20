import { useMemo } from 'react'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import UsuarioPrestamo from '../components/ui/UsuarioPrestamo.jsx'
import { usePrestamos } from '../hooks/usePrestamos.js'

/**
 * Agrupa la lista plana de REST por nombre de usuario, conservando el orden
 * de aparición de cada persona y de sus préstamos. No modifica los datos.
 */
export function agruparPorUsuario(prestamos) {
  const grupos = new Map()

  for (const prestamo of prestamos) {
    if (!grupos.has(prestamo.usuario)) {
      grupos.set(prestamo.usuario, [])
    }
    grupos.get(prestamo.usuario).push(prestamo)
  }

  return Array.from(grupos, ([usuario, libros]) => ({
    usuario,
    prestamos: libros,
  }))
}

/**
 * Vista de préstamos activos (solo lectura): cada usuario con los libros que
 * tiene prestados, sus datos y fechas. Los datos vienen de REST a través de
 * `usePrestamos`; no hay operaciones de creación, edición ni borrado.
 */
export default function Prestamos() {
  const { prestamos, loading, error, refetch } = usePrestamos()
  const grupos = useMemo(() => agruparPorUsuario(prestamos), [prestamos])

  return (
    <section
      aria-labelledby="titulo-prestamos"
      aria-busy={loading}
      className="contenedor py-8 sm:py-12"
    >
      <header className="border-b-2 border-tinta pb-6">
        <h1
          id="titulo-prestamos"
          className="titulo-display text-3xl text-tinta sm:text-5xl"
        >
          Préstamos activos
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-tinta-suave sm:text-lg">
          Quién tiene cada libro de la biblioteca y las fechas de préstamo y
          devolución.
        </p>
      </header>

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner mensaje="Cargando los préstamos…" />
        ) : null}

        {!loading && error ? (
          <ErrorMessage
            titulo="No pudimos cargar los préstamos."
            mensaje={error.message}
            onReintentar={refetch}
          />
        ) : null}

        {!loading && !error && grupos.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-white px-5 py-8 text-center text-tinta-suave">
            No hay préstamos activos en este momento.
          </p>
        ) : null}

        {!loading && !error && grupos.length > 0 ? (
          <>
            <p className="dato-numerico mb-5 text-sm text-tinta-suave">
              {prestamos.length} préstamos activos a cargo de {grupos.length}{' '}
              personas.
            </p>
            <div className="grid gap-5 md:grid-cols-2">
              {grupos.map((grupo) => (
                <UsuarioPrestamo
                  key={grupo.usuario}
                  usuario={grupo.usuario}
                  prestamos={grupo.prestamos}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  )
}
