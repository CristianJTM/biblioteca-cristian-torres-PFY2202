import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './index.css'
import App from './App.jsx'
import { BASE_URL } from './lib/entorno.js'

/**
 * El worker de MSW debe estar activo ANTES de montar React: si el primer
 * fetch sale antes de que el service worker controle la página, la app
 * arranca en estado de error.
 *
 * `window.msw` solo existe cuando el mocking está activo; los specs E2E lo
 * usan para activar/restaurar handlers de error con MSW-nativo
 * (`window.msw.worker.use(...)`), sin cy.intercept.
 */
async function enableMocking() {
  const { worker } = await import('./mocks/browser.js')

  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: { url: `${BASE_URL}mockServiceWorker.js` },
  })

  return worker
}

function montarApp() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

enableMocking()
  .then((worker) => {
    window.msw = { worker }
  })
  .catch((error) => {
    // Si el worker no arranca, la app se monta igual y muestra su estado de
    // error normal en lugar de dejar una pantalla en blanco.
    console.error('No se pudo iniciar MSW:', error)
  })
  .finally(montarApp)
