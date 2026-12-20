/**
 * Vista de préstamos activos: datos exactos del contrato REST.
 * Los valores deben coincidir con src/mocks/catalogo.js (fuente única).
 */
describe('Préstamos activos con datos exactos del contrato REST', () => {
  it('muestra los 15 préstamos agrupados en 8 usuarios con libros, ISBN y fechas exactas', () => {
    cy.visit('/')

    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )

    cy.findByText(/15 préstamos activos a cargo de 8 personas\./).should(
      'be.visible',
    )
    cy.findAllByRole('article').should('have.length', 8)
    cy.findAllByRole('heading', { level: 2 }).should('have.length', 8)

    // ── Ana Riquelme: 2 filas con todos los datos exactos ────────────────
    cy.findByRole('article', { name: 'Préstamos de Ana Riquelme' }).within(
      () => {
        cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
          'be.visible',
        )
        cy.findByText('2 préstamos').should('be.visible')
        cy.findAllByRole('listitem').should('have.length', 2)

        cy.findAllByRole('listitem')
          .eq(0)
          .within(() => {
            cy.findByText('La casa de los espíritus').should('be.visible')
            cy.findByText('Isabel Allende').should('be.visible')
            cy.findByText('ISBN').should('be.visible')
            cy.findByText('978-84-01-24283-1').should('be.visible')
            cy.findByText('Préstamo').should('be.visible')
            cy.findByText('Devolución').should('be.visible')
            cy.get('time')
              .eq(0)
              .should('have.attr', 'datetime', '2026-11-03')
              .and('have.text', '03-11-2026')
            cy.get('time')
              .eq(1)
              .should('have.attr', 'datetime', '2026-11-17')
              .and('have.text', '17-11-2026')
          })

        cy.findAllByRole('listitem')
          .eq(1)
          .within(() => {
            cy.findByText('El nombre de la rosa').should('be.visible')
            cy.findByText('Umberto Eco').should('be.visible')
            cy.findByText('978-84-204-4555-3').should('be.visible')
            cy.get('time')
              .eq(0)
              .should('have.attr', 'datetime', '2026-11-05')
              .and('have.text', '05-11-2026')
            cy.get('time')
              .eq(1)
              .should('have.attr', 'datetime', '2026-11-19')
              .and('have.text', '19-11-2026')
          })
      },
    )

    // ── Dune: la misma obra aparece en los grupos de Bruno y Camila ──────
    cy.findByRole('article', { name: 'Préstamos de Bruno Soto' }).within(
      () => {
        cy.findByText('Dune').should('be.visible')
        cy.findByText('Frank Herbert').should('be.visible')
        cy.findByText('978-84-450-7370-2').should('be.visible')
        cy.findByText('10-11-2026').should('be.visible')
        cy.findByText('24-11-2026').should('be.visible')
      },
    )

    cy.findByRole('article', { name: 'Préstamos de Camila Fuentes' }).within(
      () => {
        cy.findByText('Dune').should('be.visible')
        cy.findByText('Frank Herbert').should('be.visible')
        cy.findByText('12-11-2026').should('be.visible')
        cy.findByText('26-11-2026').should('be.visible')
      },
    )

    // ── Elena Vargas: único grupo con un solo préstamo (singular) ────────
    cy.findByRole('article', { name: 'Préstamos de Elena Vargas' }).within(
      () => {
        cy.findByRole('heading', { level: 2, name: 'Elena Vargas' }).should(
          'be.visible',
        )
        cy.findByText('1 préstamo').should('be.visible')
        cy.findByText('1984').should('be.visible')
        cy.findByText('George Orwell').should('be.visible')
        cy.findByText('09-11-2026').should('be.visible')
        cy.findByText('23-11-2026').should('be.visible')
      },
    )
  })
})
