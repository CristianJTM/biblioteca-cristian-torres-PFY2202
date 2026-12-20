import { useDispatch, useSelector } from 'react-redux'
import { GENEROS } from '../../lib/generos.js'
import {
  selectGeneroSeleccionado,
  setGenero,
} from '../../store/generoSlice.js'

/**
 * Filtro de género del catálogo.
 *
 * - Lee el género activo con `useSelector` (fuente única: Redux).
 * - Lo cambia con `useDispatch(setGenero(...))`.
 * - No mantiene ningún `useState` local: el género vive solo en el store.
 */
export default function FiltroGenero() {
  const generoSeleccionado = useSelector(selectGeneroSeleccionado)
  const dispatch = useDispatch()

  return (
    <div
      role="group"
      aria-label="Filtrar catálogo por género"
      className="flex flex-wrap gap-2"
    >
      {GENEROS.map((genero) => {
        const activo = generoSeleccionado === genero.nombre

        return (
          <button
            key={genero.nombre}
            type="button"
            aria-pressed={activo}
            onClick={() => dispatch(setGenero(genero.nombre))}
            className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              activo
                ? 'border-tinta bg-tinta text-papel'
                : 'border-line bg-white text-tinta hover:border-tinta/40 hover:bg-papel-hondo'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-5 w-1.5 shrink-0 rounded-full ${genero.lomo}`}
            />
            {genero.nombre}
          </button>
        )
      })}
    </div>
  )
}
