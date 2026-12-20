import { urlAbsoluta } from './entorno.js'

/**
 * Capa fina sobre `fetch`: una sola forma de pedir JSON y una sola forma de
 * fallar (`ApiError`). Ningún componente llama a fetch directamente.
 */

export const API_BASE = urlAbsoluta('api/')

export class ApiError extends Error {
  constructor(mensaje, { status = 0, payload = null } = {}) {
    super(mensaje)
    this.name = 'ApiError'
    this.status = status
    this.payload = payload
  }
}

/**
 * Pide un recurso y devuelve el JSON.
 * - Red caída / CORS → ApiError(status 0) con mensaje de conexión.
 * - HTTP no-2xx      → ApiError(status) usando `payload.error` si existe.
 * - AbortError       → se relanza intacto para que el llamador lo ignore.
 */
export async function pedirJson(url, { signal } = {}) {
  let respuesta

  try {
    respuesta = await fetch(url, {
      signal,
      headers: { Accept: 'application/json' },
    })
  } catch (error) {
    if (error?.name === 'AbortError') throw error
    throw new ApiError(
      'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.',
      { status: 0 },
    )
  }

  if (!respuesta.ok) {
    let payload = null
    try {
      payload = await respuesta.json()
    } catch {
      payload = null
    }

    throw new ApiError(
      payload?.error ?? `La petición falló con estado ${respuesta.status}.`,
      { status: respuesta.status, payload },
    )
  }

  return respuesta.json()
}
