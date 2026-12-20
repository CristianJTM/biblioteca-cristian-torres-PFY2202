import { ApolloProvider } from '@apollo/client'
import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import AppLayout from './components/layout/AppLayout.jsx'
import { apolloClient } from './lib/apolloClient.js'
import { BASE_URL } from './lib/entorno.js'
import Catalogo from './pages/Catalogo.jsx'
import NotFound from './pages/NotFound.jsx'
import Prestamos from './pages/Prestamos.jsx'
import { store } from './store/index.js'

/**
 * Árbol de rutas de la app. Se exporta por separado para que los tests de
 * integración puedan montarlo dentro de un MemoryRouter con providers
 * nuevos por test, sin arrastrar el historial del navegador.
 */
export function RutasApp() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Prestamos />} />
        <Route path="prestamos" element={<Prestamos />} />
        <Route path="catalogo" element={<Catalogo />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

/**
 * Raíz de la aplicación: Redux Provider + ApolloProvider + BrowserRouter.
 * Sin login: la ruta `/` entra directo a Préstamos.
 *
 * `basename={BASE_URL}` hace que el mismo router funcione en desarrollo (`/`)
 * y en GitHub Pages (`/biblioteca-cristian-torres-PFY2202/`), donde el sitio
 * cuelga de un subdirectorio.
 */
export default function App() {
  return (
    <Provider store={store}>
      <ApolloProvider client={apolloClient}>
        <BrowserRouter basename={BASE_URL}>
          <RutasApp />
        </BrowserRouter>
      </ApolloProvider>
    </Provider>
  )
}
