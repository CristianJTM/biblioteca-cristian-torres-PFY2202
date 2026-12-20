describe('Navegación completa: inicio → catálogo → 404', () => {
  it('entra directo a Préstamos sin login y navega a Catálogo y de vuelta con la Navbar', () => {
    cy.visit('/')

    // Spinner de carga real (delay de 1000 ms en MSW) y llegada de los datos.
    cy.findByRole('status', { name: 'Cargando los préstamos…' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )
    cy.get('input[type="password"]').should('not.exist')
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
    cy.location('pathname').should('eq', '/')

    cy.findByRole('link', { name: 'Préstamos' }).should(
      'have.attr',
      'aria-current',
      'page',
    )
    cy.findByRole('link', { name: 'Catálogo' }).click()

    cy.location('pathname').should('eq', '/catalogo')
    cy.findByRole('heading', { level: 1, name: 'Catálogo por género' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Realismo mágico' }).should(
      'be.visible',
    )
    cy.findByRole('article', { name: 'La casa de los espíritus' }).should(
      'be.visible',
    )
    cy.findByRole('link', { name: 'Catálogo' }).should(
      'have.attr',
      'aria-current',
      'page',
    )

    // La marca es un Link interno a la página principal (sin recarga).
    cy.findByRole('link', { name: 'Lecturas para Todos' }).click()
    cy.location('pathname').should('eq', '/')
    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
  })

  it('muestra la página 404 en una ruta inexistente y su enlace vuelve a Préstamos', () => {
    cy.visit('/ruta-que-no-existe')

    cy.findByRole('heading', {
      level: 1,
      name: 'No encontramos esta página',
    }).should('be.visible')
    cy.findByText('404').should('be.visible')
    cy.findByRole('link', { name: 'Volver a los préstamos' }).click()

    cy.location('pathname').should('eq', '/')
    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )
  })
})
