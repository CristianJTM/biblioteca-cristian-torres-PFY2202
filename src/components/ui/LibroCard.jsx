import { obtenerGenero } from '../../lib/generos.js'

/**
 * Ficha de un libro del catálogo ("fila-estante"): el lomo de color a la
 * izquierda codifica el género; a la derecha van los datos, el conteo de
 * copias y las personas que tienen copias prestadas ahora mismo.
 */
export default function LibroCard({ libro }) {
  const {
    isbn,
    titulo,
    autor,
    genero,
    copiasTotales,
    copiasDisponibles,
    prestadoA,
  } = libro

  const lomo = obtenerGenero(genero)?.lomo ?? 'bg-line'
  const prestadas = copiasTotales - copiasDisponibles
  const etiquetaPrestadas =
    copiasTotales === 1
      ? `${prestadas} de 1 copia prestada`
      : `${prestadas} de ${copiasTotales} copias prestadas`
  const etiquetaDisponibles =
    copiasDisponibles === 1 ? '1 disponible' : `${copiasDisponibles} disponibles`
  const idTitulo = `libro-${isbn}`

  return (
    <li className="flex overflow-hidden rounded-2xl border border-line bg-white shadow-fila">
      <span
        aria-hidden="true"
        className={`w-2.5 shrink-0 sm:w-3 ${lomo}`}
      />

      <article aria-labelledby={idTitulo} className="min-w-0 flex-1 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
          <div className="min-w-0">
            <h3
              id={idTitulo}
              className="font-display text-xl font-semibold leading-tight text-tinta sm:text-2xl"
            >
              {titulo}
            </h3>
            <p className="mt-1 text-sm text-tinta-suave">{autor}</p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-tinta-suave">
              <span>
                <span className="font-semibold text-tinta">ISBN</span>{' '}
                <span className="dato-numerico">{isbn}</span>
              </span>
              <span>
                <span className="font-semibold text-tinta">Género</span>{' '}
                {genero}
              </span>
            </p>
          </div>

          <div className="shrink-0 lg:text-right">
            <p className="dato-numerico text-sm font-semibold text-tinta">
              {etiquetaPrestadas}
            </p>
            <p
              className={`dato-numerico mt-0.5 text-sm font-medium ${
                copiasDisponibles > 0 ? 'text-hoja' : 'text-sello'
              }`}
            >
              {etiquetaDisponibles}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-line pt-3">
          {prestadoA.length > 0 ? (
            <>
              <p className="text-xs font-semibold text-tinta-suave">
                En préstamo a
              </p>
              <ul
                className="mt-2 flex flex-wrap gap-2"
                aria-label={`Personas con copias prestadas de ${titulo}`}
              >
                {prestadoA.map((nombre) => (
                  <li
                    key={nombre}
                    className="rounded-full bg-papel-hondo px-3 py-1 text-xs font-medium text-tinta"
                  >
                    {nombre}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-tinta-suave">
              Nadie tiene copias prestadas de este libro.
            </p>
          )}
        </div>
      </article>
    </li>
  )
}
