import { configureStore } from '@reduxjs/toolkit'
import { generoReducer } from './generoSlice.js'

/**
 * Fábrica de store: la app usa el singleton `store` y cada test crea uno
 * nuevo con `crearStore()` para que el estado de un test no se filtre al
 * siguiente.
 *
 * `preloadedState` (opcional) permite a un test arrancar con un género
 * distinto sin pasar por la UI.
 */
export function crearStore(preloadedState) {
  return configureStore({
    reducer: {
      genero: generoReducer,
    },
    preloadedState,
  })
}

export const store = crearStore()
