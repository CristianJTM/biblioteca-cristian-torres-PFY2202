/**
 * Indicador de carga accesible. `role="status"` + `aria-live="polite"`
 * anuncian el estado sin mover el foco; el nombre accesible es `mensaje`.
 */
export default function LoadingSpinner({
  mensaje = 'Cargando el contenido…',
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={mensaje}
      className="flex items-center gap-3 rounded-2xl border border-line bg-white px-5 py-6 text-tinta-suave"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 shrink-0 rounded-full border-2 border-line border-t-sello motion-safe:animate-spin"
      />
      <span className="text-sm font-medium">{mensaje}</span>
    </div>
  )
}
