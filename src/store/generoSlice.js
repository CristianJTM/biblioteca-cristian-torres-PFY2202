import { createSlice } from '@reduxjs/toolkit'
import { GENERO_INICIAL } from '../lib/generos.js'

/**
 * Estado UI del filtro del catálogo.
 *
 * En el store vive SOLO el género seleccionado. Los datos del servidor NO se
 * guardan acá: los préstamos (REST) viven en `usePrestamos` y el catálogo
 * (GraphQL) en la caché de Apollo.
 */
export const estadoInicial = {
  generoSeleccionado: GENERO_INICIAL,
}

const generoSlice = createSlice({
  name: 'genero',
  initialState: estadoInicial,
  reducers: {
    setGenero(state, action) {
      state.generoSeleccionado = action.payload
    },
  },
})

export const { setGenero } = generoSlice.actions

/** Selector del género activo para `useSelector(selectGeneroSeleccionado)`. */
export const selectGeneroSeleccionado = (state) =>
  state.genero.generoSeleccionado

export const generoReducer = generoSlice.reducer
