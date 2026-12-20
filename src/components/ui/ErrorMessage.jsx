/**
 * Bloque de error reutilizable: explica qué pasó y, si hay `onReintentar`,
 * ofrece una acción concreta para volver a intentarlo.
 */
export default function ErrorMessage({
  titulo = 'Algo no salió como esperábamos.',
  mensaje = '',
  onReintentar,
}) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-sello/25 bg-white p-6 shadow-fila sm:p-7"
    >
      <h2 className="font-display text-xl font-semibold leading-tight text-tinta sm:text-2xl">
        {titulo}
      </h2>
      {mensaje ? (
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-tinta-suave">
          {mensaje}
        </p>
      ) : null}
      {onReintentar ? (
        <button
          type="button"
          onClick={onReintentar}
          className="mt-5 inline-flex items-center rounded-xl bg-sello px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sello/90"
        >
          Reintentar
        </button>
      ) : null}
    </div>
  )
}
