const FORMATEADOR_FECHA = new Intl.DateTimeFormat('es-CL', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

/**
 * Formatea una fecha ISO `YYYY-MM-DD` como `dd-mm-aaaa` (es-CL), sin que la
 * zona horaria del navegador pueda correr el día. Determinista para tests.
 */
export function formatearFecha(iso) {
  return FORMATEADOR_FECHA.format(new Date(`${iso}T00:00:00Z`))
}
