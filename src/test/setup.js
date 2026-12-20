import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './server.js'

/**
 * Puente jsdom ↔ Node/undici para AbortSignal.
 *
 * En jsdom, `new AbortController()` crea un AbortSignal de jsdom; el fetch de
 * Node (y el FetchRequest de MSW) exige un AbortSignal nativo de Node y lanza
 * "Expected signal to be an instance of AbortSignal". En el navegador real
 * ambos son la misma clase y esto no ocurre.
 *
 * Tomamos la señal que llega a fetch y la quitamos SOLO en tests, antes de que
 * el fetch interceptado por MSW la valide. El comportamiento de aborto se
 * verifica en tests que espían fetch directamente (ahí ven la señal original
 * de jsdom y comprueban `aborted`).
 */
function instalarPuenteAbortSignal() {
  const fetchConMsw = globalThis.fetch

  globalThis.fetch = (entrada, opciones) => {
    if (opciones?.signal) {
      const { signal: _senalDeJsdom, ...opcionesSinSenal } = opciones
      return fetchConMsw(entrada, opcionesSinSenal)
    }

    return fetchConMsw(entrada, opciones)
  }
}

// MSW intercepta fetch en Node con los mismos handlers de la app.
beforeAll(() => {
  server.listen({ onUnhandledRequest: 'warn' })
  instalarPuenteAbortSignal()
})

afterEach(() => {
  cleanup()
  // Un test que agregue overrides (server.use) no debe filtrarlos al siguiente.
  server.resetHandlers()
})

afterAll(() => server.close())
