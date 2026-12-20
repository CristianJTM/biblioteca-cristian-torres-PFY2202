import { Link } from 'react-router'

/** Vista para cualquier ruta inexistente, con una salida clara a Préstamos. */
export default function NotFound() {
  return (
    <section
      aria-labelledby="titulo-no-encontrado"
      className="contenedor py-16 sm:py-24"
    >
      <p className="font-display text-6xl font-bold leading-none text-sello sm:text-7xl">
        404
      </p>
      <h1
        id="titulo-no-encontrado"
        className="titulo-display mt-3 text-3xl text-tinta sm:text-5xl"
      >
        No encontramos esta página
      </h1>
      <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-tinta-suave sm:text-lg">
        Puede que el enlace haya cambiado o que la dirección no exista en el
        catálogo de la biblioteca.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center rounded-xl bg-tinta px-4 py-2.5 text-sm font-semibold text-papel transition-colors hover:bg-tinta/90"
      >
        Volver a los préstamos
      </Link>
    </section>
  )
}
