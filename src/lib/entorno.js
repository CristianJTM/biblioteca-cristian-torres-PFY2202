/**
 * Resolución de la raíz de la app en cada entorno.
 *
 * - Navegador: origen real + BASE_URL (en GitHub Pages sería /<repo>/).
 * - Node/jsdom: no existe una URL relativa válida para fetch, así que se usa
 *   un origen fijo (ver `environmentOptions.jsdom.url` en vite.config.js).
 *
 * api.js (REST) y apolloClient.js (GraphQL) solo piden URLs absolutas aquí.
 */
export const BASE_URL = import.meta.env.BASE_URL ?? '/'

const ORIGEN =
  typeof window === 'undefined' ? 'http://localhost' : window.location.origin

/** Base sin barra final, lista para `BrowserRouter basename`. */
export const BASENAME = BASE_URL.replace(/\/$/, '')

/** Raíz con barra final: `http://localhost/` o `https://host/repo/`. */
export const RAIZ = `${ORIGEN}${BASE_URL}`

/** Une la raíz con una ruta relativa, sin duplicar la barra. */
export function urlAbsoluta(ruta) {
  return `${RAIZ}${ruta.replace(/^\//, '')}`
}
