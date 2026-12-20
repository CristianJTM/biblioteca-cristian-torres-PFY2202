import { delay, graphql, http, HttpResponse } from 'msw'

/**
 * Overrides de error MSW-nativos: se activan con `window.msw.worker.use(...)`
 * desde el spec (sin cy.intercept). Los handlers se construyen con la misma
 * API pública de MSW que usa la app.
 */
const errorPrestamos = http.get('*/api/prestamos', async () => {
  await delay(0)
  return HttpResponse.json({ error: 'Error del servidor' }, { status: 500 })
})

const errorCatalogo = graphql.query('Catalogo', async () => {
  await delay(0)
  return HttpResponse.json({
    errors: [
      {
        message: 'El catálogo no está disponible en este momento.',
        path: ['catalogo'],
      },
    ],
  })
})

describe('Manejo de errores con overrides MSW-nativos (worker.use + resetHandlers)', () => {
  afterEach(() => {
    // Red de seguridad: si un test falla antes de su reset explícito, el
    // siguiente igual arranca con los handlers originales del worker.
    cy.window().then((win) => {
      win.msw?.worker?.resetHandlers()
    })
  })

  it('muestra el error REST inyectado con worker.use() y se recupera tras resetHandlers()', () => {
    cy.visit('/')

    // Regla: esperar contenido real respaldado por MSW antes de tocar el worker.
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
    cy.window().its('msw.worker.use').should('be.a', 'function')

    cy.window().then((win) => {
      win.msw.worker.use(errorPrestamos)
    })

    // Remontar Préstamos dispara un fetch REST nuevo que ya toma el override.
    cy.findByRole('link', { name: 'Catálogo' }).click()
    cy.findByRole('heading', { level: 1, name: 'Catálogo por género' }).should(
      'be.visible',
    )
    cy.findByRole('link', { name: 'Préstamos' }).click()
    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )

    cy.findByRole('alert')
      .should('be.visible')
      .and('contain', 'No pudimos cargar los préstamos.')
      .and('contain', 'Error del servidor')
    cy.findByRole('button', { name: 'Reintentar' }).should('be.visible')
    cy.get('article').should('not.exist')

    // Restaurar los handlers originales y recuperarse con Reintentar.
    cy.window().then((win) => {
      win.msw.worker.resetHandlers()
    })
    cy.findByRole('button', { name: 'Reintentar' }).click()

    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
    cy.findByText(/15 préstamos activos a cargo de 8 personas\./).should(
      'be.visible',
    )
    cy.get('[role="alert"]').should('not.exist')
  })

  it('muestra el error GraphQL inyectado con worker.use() y se recupera tras resetHandlers()', () => {
    cy.visit('/')

    // Esperar datos REST reales garantiza que worker.start() ya terminó.
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
    cy.window().its('msw.worker.use').should('be.a', 'function')

    cy.window().then((win) => {
      win.msw.worker.use(errorCatalogo)
    })

    cy.findByRole('link', { name: 'Catálogo' }).click()
    cy.findByRole('heading', { level: 1, name: 'Catálogo por género' }).should(
      'be.visible',
    )
    cy.findByRole('button', { name: 'Ciencia ficción' }).should('be.visible')

    cy.findByRole('alert')
      .should('be.visible')
      .and('contain', 'No pudimos cargar el catálogo.')
      .and(
        'contain',
        'El catálogo no está disponible en este momento.',
      )
    cy.get('article').should('not.exist')
    cy.findByRole('button', { name: 'Reintentar' }).should('be.visible')

    // Restaurar los handlers originales y recuperarse con Reintentar.
    cy.window().then((win) => {
      win.msw.worker.resetHandlers()
    })
    cy.findByRole('button', { name: 'Reintentar' }).click()

    cy.findByRole('heading', { level: 2, name: 'Realismo mágico' }).should(
      'be.visible',
    )
    cy.findAllByRole('article').should('have.length', 4)
    cy.findByRole('article', { name: 'La casa de los espíritus' }).should(
      'be.visible',
    )
    cy.get('[role="alert"]').should('not.exist')
  })
})
