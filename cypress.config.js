import { defineConfig } from 'cypress'
import coverageTask from '@cypress/code-coverage/task'

export default defineConfig({
  // Cypress 16 reemplazó Cypress.env() por expose; @cypress/code-coverage v4
  // lee su configuración desde aquí. Verificamos cobertura solo del frontend
  // (la app no tiene backend real: MSW vive en el navegador).
  expose: {
    codeCoverage: {
      expectFrontendCoverageOnly: true,
      // Enforce los umbrales de .nycrc.json (50%) al final de `cypress run`.
      checkCoverage: true,
    },
  },
  e2e: {
    // Mismo host/puerto que `npm run dev:e2e` (IPv4 explícito para Windows).
    baseUrl: 'http://127.0.0.1:5173',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 900,
    video: false,
    // Los handlers de MSW simulan delay(1000): dejamos margen real.
    defaultCommandTimeout: 8000,
    requestTimeout: 10000,
    responseTimeout: 10000,
    retries: { runMode: 0, openMode: 0 },
    setupNodeEvents(on, config) {
      // Registra las tareas de cobertura y delega el reporte a nyc.
      coverageTask(on, config)
      return config
    },
  },
})
