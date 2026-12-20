import { useQuery } from '@apollo/client'
import { useSelector } from 'react-redux'
import ErrorMessage from '../components/ui/ErrorMessage.jsx'
import FiltroGenero from '../components/ui/FiltroGenero.jsx'
import LibroCard from '../components/ui/LibroCard.jsx'
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'
import { CATALOGO_QUERY } from '../graphql/catalogo.js'
import { obtenerGenero } from '../lib/generos.js'
import { selectGeneroSeleccionado } from '../store/generoSlice.js'

/**
 * Vista de catálogo filtrado por género (solo lectura).
 *
 * El género activo se lee de Redux con `useSelector` y se pasa como variable
 * `{ genero }` a `useQuery`. No hay `useState` local de género ni filtrado en
 * el cliente: el backend mock devuelve como máximo 10 libros del género.
 */
export default function Catalogo() {
  const genero = useSelector(selectGeneroSeleccionado)
  const { data, loading, error, refetch } = useQuery(CATALOGO_QUERY, {
    variables: { genero },
    notifyOnNetworkStatusChange: true,
  })

  const libros = data?.catalogo ?? []
  const meta = obtenerGenero(genero)

  return (
    <section
      aria-labelledby="titulo-catalogo"
      aria-busy={loading}
      className="contenedor py-8 sm:py-12"
    >
      <header className="border-b-2 border-tinta pb-6">
        <h1
          id="titulo-catalogo"
          className="titulo-display text-3xl text-tinta sm:text-5xl"
        >
          Catálogo por género
        </h1>
        <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-tinta-suave sm:text-lg">
          Hasta diez libros por género, con sus copias disponibles y quién las
          tiene prestadas ahora mismo.
        </p>
      </header>

      <div className="mt-6">
        <FiltroGenero />
      </div>

      <div className="mt-8">
        {loading ? (
          <LoadingSpinner mensaje="Cargando el catálogo…" />
        ) : null}

        {!loading && error ? (
          <ErrorMessage
            titulo="No pudimos cargar el catálogo."
            mensaje={error.message}
            onReintentar={() => refetch()}
          />
        ) : null}

        {!loading && !error && libros.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-white px-5 py-8 text-center">
            <p className="font-display text-xl font-semibold text-tinta">
              No hay libros en este género todavía.
            </p>
            <p className="mt-2 text-sm text-tinta-suave">
              Elige otro género en el filtro para seguir explorando.
            </p>
          </div>
        ) : null}

        {!loading && !error && libros.length > 0 ? (
          <>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
              <h2 className="font-display text-2xl font-semibold text-tinta sm:text-3xl">
                {genero}
              </h2>
              <p className="dato-numerico text-sm text-tinta-suave">
                {libros.length} libros en este género
              </p>
            </div>

            {meta ? (
              <p className="mb-5 max-w-[65ch] text-sm leading-relaxed text-tinta-suave">
                {meta.descripcion}
              </p>
            ) : null}

            <ul className="grid gap-4" aria-label={`Libros de ${genero}`}>
              {libros.map((libro) => (
                <LibroCard key={libro.isbn} libro={libro} />
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </section>
  )
}
