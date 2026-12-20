import { Link, NavLink } from 'react-router'

function claseEnlace({ isActive }) {
  return [
    'rounded-full px-3 py-1.5 text-sm font-semibold transition-colors',
    isActive
      ? 'bg-papel text-tinta'
      : 'text-papel/80 hover:bg-papel/10 hover:text-papel',
  ].join(' ')
}

/**
 * Cabecera del sitio: marca (Link a la página principal) y navegación interna
 * con NavLink (React Router v7). Nunca usa `<a href>`.
 */
export default function Navbar() {
  return (
    <header className="border-b border-papel/10 bg-tinta text-papel">
      <div className="contenedor flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="inline-flex items-center gap-3 self-start rounded-lg">
          <span aria-hidden="true" className="flex items-end gap-1">
            <span className="h-6 w-1.5 rounded-sm bg-lomo-ciruela" />
            <span className="h-4 w-1.5 rounded-sm bg-lomo-mostaza" />
            <span className="h-5 w-1.5 rounded-sm bg-lomo-azul" />
            <span className="h-7 w-1.5 rounded-sm bg-papel" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Lecturas para Todos
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          <NavLink to="/" end className={claseEnlace}>
            Préstamos
          </NavLink>
          <NavLink to="/catalogo" className={claseEnlace}>
            Catálogo
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
