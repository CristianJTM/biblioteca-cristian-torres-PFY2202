import { ApolloProvider } from '@apollo/client'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'
import { crearApolloClient } from '../lib/apolloClient.js'
import { crearStore } from '../store/index.js'

/**
 * Monta un componente con los tres providers reales de la app:
 * Redux (`Provider`) + Apollo + Router en memoria.
 *
 * - Cada llamada crea un store Redux NUEVO (sin estado heredado entre tests).
 * - Cada llamada crea un cliente Apollo NUEVO (caché limpia entre tests).
 * - `route`: URL inicial (acepta querystring).
 * - `path`: patrón de ruta a montar (p. ej. '/catalogo').
 * - `store` / `client`: permiten inyectar instancias propias si un test
 *   necesita inspeccionarlas antes de montar.
 */
export function renderWithProviders(
  ui,
  { route = '/', path = '*', client, store: storePersonalizado } = {},
) {
  const apolloClient = client ?? crearApolloClient()
  const store = storePersonalizado ?? crearStore()

  const utilidades = render(
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <MemoryRouter initialEntries={[route]}>
          <Routes>
            <Route path={path} element={ui} />
          </Routes>
        </MemoryRouter>
      </ApolloProvider>
    </Provider>,
  )

  return { ...utilidades, apolloClient, store }
}
