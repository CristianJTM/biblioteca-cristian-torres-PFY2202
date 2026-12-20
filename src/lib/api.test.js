import { describe, expect, it, vi } from 'vitest'
import { API_BASE, ApiError, pedirJson } from './api.js'

function respuestaJson(data, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    json: vi.fn().mockResolvedValue(data),
  }
}

describe('api.js — capa REST', () => {
  it('expone una base absoluta determinista', () => {
    expect(API_BASE).toBe('http://localhost/api/')
  })

  it('devuelve el JSON cuando la respuesta es 2xx', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(respuestaJson([{ titulo: 'Dune' }]))
    const controlador = new AbortController()

    const data = await pedirJson(`${API_BASE}prestamos`, {
      signal: controlador.signal,
    })

    expect(data).toEqual([{ titulo: 'Dune' }])
    expect(fetchMock).toHaveBeenCalledWith('http://localhost/api/prestamos', {
      signal: controlador.signal,
      headers: { Accept: 'application/json' },
    })
  })

  it('lanza ApiError con el mensaje del backend en HTTP no-2xx', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      respuestaJson(
        { error: 'Error del servidor' },
        { ok: false, status: 500 },
      ),
    )

    const fallo = await pedirJson(`${API_BASE}prestamos`).catch((e) => e)

    expect(fallo).toBeInstanceOf(ApiError)
    expect(fallo).toMatchObject({
      name: 'ApiError',
      message: 'Error del servidor',
      status: 500,
      payload: { error: 'Error del servidor' },
    })
  })

  it('usa un mensaje de respaldo si el cuerpo del error no es JSON', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 503,
      json: vi.fn().mockRejectedValue(new SyntaxError('Unexpected token')),
    })

    const fallo = await pedirJson(`${API_BASE}prestamos`).catch((e) => e)

    expect(fallo).toBeInstanceOf(ApiError)
    expect(fallo).toMatchObject({
      message: 'La petición falló con estado 503.',
      status: 503,
      payload: null,
    })
  })

  it('convierte una caída de red en ApiError de conexión (status 0)', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(
      new TypeError('fetch failed'),
    )

    const fallo = await pedirJson(`${API_BASE}prestamos`).catch((e) => e)

    expect(fallo).toBeInstanceOf(ApiError)
    expect(fallo.status).toBe(0)
    expect(fallo.message).toContain('No pudimos conectar con el servidor')
  })

  it('relanza AbortError intacto para que el llamador lo ignore', async () => {
    const abortado = new DOMException('La petición fue abortada', 'AbortError')
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(abortado)

    const fallo = await pedirJson(`${API_BASE}prestamos`).catch((e) => e)

    expect(fallo).toBe(abortado)
    expect(fallo).not.toBeInstanceOf(ApiError)
  })
})
