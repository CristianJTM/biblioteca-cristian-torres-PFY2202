import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../lib/api.js'
import { handlersErrorPrestamos } from '../mocks/handlers.js'
import { server } from '../test/server.js'
import { usePrestamos } from './usePrestamos.js'

const esperarCiclo = () => new Promise((listo) => setTimeout(listo, 0))

describe('usePrestamos — hook REST con loading/error/retry/abort', () => {
  it('arranca en loading y entrega los 15 préstamos del contrato REST', async () => {
    const { result } = renderHook(() => usePrestamos())

    expect(result.current.loading).toBe(true)
    expect(result.current.error).toBeNull()
    expect(result.current.prestamos).toEqual([])

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.error).toBeNull()
    expect(result.current.prestamos).toHaveLength(15)
    expect(result.current.prestamos[0]).toEqual({
      usuario: 'Ana Riquelme',
      libro: {
        titulo: 'La casa de los espíritus',
        autor: 'Isabel Allende',
        isbn: '978-84-01-24283-1',
      },
      fechaPrestamo: '2026-11-03',
      fechaDevolucion: '2026-11-17',
    })
  })

  it('expone el ApiError 500 cuando la página trae ?fail=500', async () => {
    window.history.replaceState({}, '', '/?fail=500')

    try {
      const { result } = renderHook(() => usePrestamos())

      await waitFor(() => expect(result.current.loading).toBe(false))

      expect(result.current.error).toBeInstanceOf(ApiError)
      expect(result.current.error.status).toBe(500)
      expect(result.current.error.message).toBe('Error del servidor')
      expect(result.current.prestamos).toEqual([])
    } finally {
      window.history.replaceState({}, '', '/')
    }
  })

  it('se recupera al reintentar después de un error', async () => {
    server.use(...handlersErrorPrestamos())

    const { result } = renderHook(() => usePrestamos())

    await waitFor(() => expect(result.current.error).not.toBeNull())
    expect(result.current.error.status).toBe(500)

    server.resetHandlers()
    act(() => result.current.refetch())

    await waitFor(() => expect(result.current.prestamos).toHaveLength(15))

    expect(result.current.error).toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('refetch() dispara una petición nueva', async () => {
    const pedir = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ ok: true, json: async () => [{ usuario: 'Ana' }] })

    const { result } = renderHook(() => usePrestamos())

    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(pedir).toHaveBeenCalledTimes(1)

    act(() => result.current.refetch())

    await waitFor(() => expect(pedir).toHaveBeenCalledTimes(2))
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.prestamos).toEqual([{ usuario: 'Ana' }])
  })

  it('ignora el AbortError en vez de mostrar un error', async () => {
    const abortado = new DOMException('La operación fue abortada.', 'AbortError')
    const pedir = vi
      .spyOn(globalThis, 'fetch')
      .mockRejectedValue(abortado)

    const { result } = renderHook(() => usePrestamos())

    await waitFor(() => expect(pedir).toHaveBeenCalled())
    await esperarCiclo()

    expect(result.current.error).toBeNull()
    expect(result.current.prestamos).toEqual([])
  })

  it('aborta la petición en curso al desmontar', async () => {
    let senal
    vi.spyOn(globalThis, 'fetch').mockImplementation((url, { signal } = {}) => {
      senal = signal
      return new Promise(() => {})
    })

    const { unmount } = renderHook(() => usePrestamos())

    await waitFor(() => expect(senal).toBeDefined())
    expect(senal.aborted).toBe(false)

    unmount()

    expect(senal.aborted).toBe(true)
  })

  it('ignora una respuesta que llega después de desmontar', async () => {
    let resolver
    const pedir = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () =>
        new Promise((resolve) => {
          resolver = resolve
        }),
    )

    const { unmount } = renderHook(() => usePrestamos())

    await waitFor(() => expect(resolver).toBeDefined())
    unmount()

    resolver({ ok: true, json: async () => [{ usuario: 'Tarde' }] })
    await esperarCiclo()

    expect(pedir).toHaveBeenCalledTimes(1)
  })
})
