import { Outlet } from 'react-router'
import Navbar from './Navbar.jsx'

/** Estructura común de todas las vistas: cabecera, contenido y pie. */
export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-papel">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line">
        <div className="contenedor flex flex-col gap-1 py-5 text-sm text-tinta-suave sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display font-semibold text-tinta">
            Lecturas para Todos
          </p>
          <p>Consulta pública de solo lectura. No requiere registro.</p>
        </div>
      </footer>
    </div>
  )
}
