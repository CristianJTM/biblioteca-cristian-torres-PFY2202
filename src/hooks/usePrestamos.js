import { useCallback, useEffect, useState } from 'react'
import { API_BASE, pedirJson } from '../lib/api.js'

const URL_PRESTAMOS = `${API_BASE}prestamos`

/**
 * Única puerta de entrada a la lista REST de préstamos activos.
 *
 * - `loading` arranca en true y vuelve a false cuando la petición termina.
 * - `error` guarda el ApiError (p. ej. status 500) sin romper la vista.
 * - `refetch()` dispara una petición nueva; la UI lo usa como "Reintentar".
 * - Al desmontar (o al reintentar) se aborta la petición pendiente para no
 *   escribir estado de un componente desmontado.
 */
export function usePrestamos() {
  const [prestamos, setPrestamos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()
    let vigente = true

    setLoading(true)
    setError(null)

    pedirJson(URL_PRESTAMOS, { signal: controlador.signal })
      .then((lista) => {
        if (!vigente) return
        setPrestamos(lista)
        setLoading(false)
      })
      .catch((fallo) => {
        if (!vigente || fallo?.name === 'AbortError') return
        setPrestamos([])
        setError(fallo)
        setLoading(false)
      })

    return () => {
      vigente = false
      controlador.abort()
    }
  }, [intento])

  const refetch = useCallback(() => setIntento((n) => n + 1), [])

  return { prestamos, loading, error, refetch }
}
