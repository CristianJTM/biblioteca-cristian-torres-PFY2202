import { graphql, http, HttpResponse, delay } from 'msw'
import { construirLibro, librosDeGenero, listarPrestamos } from './catalogo.js'

/** Máximo de libros que el backend mock devuelve por género. */
export const MAX_LIBROS_POR_GENERO = 10

/**
 * Los mismos handlers alimentan el worker (navegador/Cypress) y el servidor
 * de MSW en Node (Vitest). `delayMs` permite apagar la latencia simulada en
 * los tests unitarios sin tocar el comportamiento real de la demo.
 */
export function crearHandlers({
  delayMs = 1000,
  // En desarrollo React StrictMode ejecuta el efecto dos veces: el primer
  // fetch se aborta y nunca se ve; se consumen dos fallos para que el error
  // visible sea el segundo. En producción el efecto corre una sola vez.
  fallosIniciales = import.meta.env.DEV ? 2 : 1,
} = {}) {
  // Interruptor de error SOLO para la capa de mocks: `?fail=500` en la URL de
  // la página hace fallar las primeras peticiones REST. El siguiente intento
  // (Reintentar) responde normal, sin que la app sepa que existe.
  let fallosRestantes = fallosIniciales

  const interruptorActivo = (request) => {
    const candidatas = [
      request.url,
      request.referrer,
      request.headers.get('referer') ?? '',
      globalThis.location?.href ?? '',
    ]

    return candidatas.some((url) => {
      try {
        return new URL(url).searchParams.get('fail') === '500'
      } catch {
        return false
      }
    })
  }

  return [
    /** GET /api/prestamos → lista plana de préstamos activos (REST). */
    http.get('*/api/prestamos', async ({ request }) => {
      await delay(delayMs)

      if (interruptorActivo(request) && fallosRestantes > 0) {
        fallosRestantes -= 1
        return HttpResponse.json({ error: 'Error del servidor' }, { status: 500 })
      }

      return HttpResponse.json(listarPrestamos())
    }),

    /**
     * POST /graphql → catálogo filtrado por género.
     * El truncado a 10 ocurre AQUÍ (backend mock), no en el frontend.
     * Un género sin libros responde `[]`, no un error.
     */
    graphql.query('Catalogo', async ({ variables }) => {
      await delay(delayMs)

      const genero = typeof variables?.genero === 'string' ? variables.genero : ''
      const libros = librosDeGenero(genero)
        .slice(0, MAX_LIBROS_POR_GENERO)
        .map(construirLibro)

      return HttpResponse.json({ data: { catalogo: libros } })
    }),
  ]
}

/** Handlers de la demo: latencia de 1 s como pide el contrato. */
export const handlers = crearHandlers()

/**
 * Handlers de error para E2E: se activan con `window.msw.worker.use(...)`
 * desde Cypress (MSW-nativo, sin cy.intercept). Se exportan desde la misma
 * fuente de mocks para no duplicar contratos.
 */
export function handlersErrorPrestamos({ delayMs = 0 } = {}) {
  return [
    http.get('*/api/prestamos', async () => {
      await delay(delayMs)
      return HttpResponse.json({ error: 'Error del servidor' }, { status: 500 })
    }),
  ]
}

export function handlersErrorCatalogo({ delayMs = 0 } = {}) {
  return [
    graphql.query('Catalogo', async () => {
      await delay(delayMs)
      return HttpResponse.json({
        errors: [
          {
            message: 'El catálogo no está disponible en este momento.',
            path: ['catalogo'],
          },
        ],
      })
    }),
  ]
}
