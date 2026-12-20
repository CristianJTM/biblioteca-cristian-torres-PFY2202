import { formatearFecha } from '../../lib/fechas.js'

/**
 * Una fila del registro de préstamos: datos del libro a la izquierda y las
 * dos fechas tabuladas a la derecha (en móvil se apilan).
 */
export default function PrestamoRow({ prestamo }) {
  const { libro, fechaPrestamo, fechaDevolucion } = prestamo

  return (
    <li className="grid gap-3 px-5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-6 sm:px-6">
      <div className="min-w-0">
        <p className="font-semibold leading-snug text-tinta">{libro.titulo}</p>
        <p className="mt-0.5 text-sm text-tinta-suave">{libro.autor}</p>
        <p className="mt-2 text-xs text-tinta-suave">
          <span className="font-semibold text-tinta">ISBN</span>{' '}
          <span className="dato-numerico">{libro.isbn}</span>
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-x-5 gap-y-1 text-sm sm:text-right">
        <div>
          <dt className="text-xs text-tinta-suave">Préstamo</dt>
          <dd className="dato-numerico font-medium text-tinta">
            <time dateTime={fechaPrestamo}>{formatearFecha(fechaPrestamo)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-tinta-suave">Devolución</dt>
          <dd className="dato-numerico font-medium text-sello">
            <time dateTime={fechaDevolucion}>
              {formatearFecha(fechaDevolucion)}
            </time>
          </dd>
        </div>
      </dl>
    </li>
  )
}
