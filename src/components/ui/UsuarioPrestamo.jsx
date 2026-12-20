import PrestamoRow from './PrestamoRow.jsx'

/**
 * Grupo del registro de préstamos: una persona y todos los libros que tiene
 * actualmente en préstamo. La cabecera oscura separa cada grupo sin duplicar
 * el título del libro fuera de su fila.
 */
export default function UsuarioPrestamo({ usuario, prestamos }) {
  const cantidad = prestamos.length
  const resumen = cantidad === 1 ? '1 préstamo' : `${cantidad} préstamos`

  return (
    <article
      aria-label={`Préstamos de ${usuario}`}
      className="overflow-hidden rounded-2xl border border-line bg-white shadow-fila"
    >
      <header className="flex items-baseline justify-between gap-4 bg-tinta px-5 py-4 text-papel sm:px-6">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          {usuario}
        </h2>
        <p className="dato-numerico shrink-0 text-sm text-papel/75">{resumen}</p>
      </header>

      <ul className="divide-y divide-line" aria-label={`Libros de ${usuario}`}>
        {prestamos.map((prestamo) => (
          <PrestamoRow
            key={`${prestamo.libro.isbn}-${prestamo.fechaPrestamo}`}
            prestamo={prestamo}
          />
        ))}
      </ul>
    </article>
  )
}
