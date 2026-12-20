/**
 * Catálogo filtrado por género: el filtro vive en Redux (Reducer
 * generoSlice) y el backend mock trunca a máximo 10 libros por género.
 */
describe('Catálogo filtrado por género con Redux (máximo 10 por género)', () => {
  it('muestra el género inicial, cambia con los botones y trunca a 10 en Ciencia ficción', () => {
    cy.visit('/catalogo')

    cy.findByRole('heading', { level: 1, name: 'Catálogo por género' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Realismo mágico' }).should(
      'be.visible',
    )

    // Estado inicial del filtro.
    cy.findByRole('button', { name: 'Realismo mágico' }).should(
      'have.attr',
      'aria-pressed',
      'true',
    )
    cy.findByRole('button', { name: 'Ciencia ficción' }).should(
      'have.attr',
      'aria-pressed',
      'false',
    )
    cy.findByText('4 libros en este género').should('be.visible')
    cy.findAllByRole('article').should('have.length', 4)

    cy.findByRole('article', { name: 'La casa de los espíritus' }).within(
      () => {
        cy.findByRole('heading', {
          level: 3,
          name: 'La casa de los espíritus',
        }).should('be.visible')
        cy.findByText('Isabel Allende').should('be.visible')
        cy.findByText('978-84-01-24283-1').should('be.visible')
        cy.findByText('1 de 1 copia prestada').should('be.visible')
        cy.findByText('0 disponibles').should('be.visible')
        cy.findByRole('list', {
          name: 'Personas con copias prestadas de La casa de los espíritus',
        }).within(() => {
          cy.findByText('Ana Riquelme').should('be.visible')
        })
      },
    )

    cy.findByRole('article', { name: 'Pedro Páramo' }).within(() => {
      cy.findByText('0 de 2 copias prestadas').should('be.visible')
      cy.findByText('2 disponibles').should('be.visible')
      cy.findByText(
        'Nadie tiene copias prestadas de este libro.',
      ).should('be.visible')
    })

    // ── Cambio a Ciencia ficción: el handler devuelve 10 de 11 ───────────
    cy.findByRole('button', { name: 'Ciencia ficción' }).click()

    cy.findByRole('button', { name: 'Ciencia ficción' }).should(
      'have.attr',
      'aria-pressed',
      'true',
    )
    cy.findByRole('button', { name: 'Realismo mágico' }).should(
      'have.attr',
      'aria-pressed',
      'false',
    )
    cy.findByRole('heading', { level: 2, name: 'Ciencia ficción' }).should(
      'be.visible',
    )
    cy.findByText('10 libros en este género').should('be.visible')
    cy.findAllByRole('article').should('have.length', 10)
    // Solaris es el libro 11 de Ciencia ficción: el truncado es del backend.
    cy.contains('Solaris').should('not.exist')

    cy.findByRole('article', { name: 'Dune' }).within(() => {
      cy.findByRole('heading', { level: 3, name: 'Dune' }).should('be.visible')
      cy.findByText('Frank Herbert').should('be.visible')
      cy.findByText('978-84-450-7370-2').should('be.visible')
      cy.findByText('2 de 3 copias prestadas').should('be.visible')
      cy.findByText('1 disponible').should('be.visible')
      cy.findByRole('list', {
        name: 'Personas con copias prestadas de Dune',
      }).within(() => {
        cy.findAllByRole('listitem').should('have.length', 2)
        cy.findByText('Bruno Soto').should('be.visible')
        cy.findByText('Camila Fuentes').should('be.visible')
      })
    })

    // ── Cambio a Novela policial: se vuelve a consultar con el nuevo género
    cy.findByRole('button', { name: 'Novela policial' }).click()

    cy.findByRole('button', { name: 'Novela policial' }).should(
      'have.attr',
      'aria-pressed',
      'true',
    )
    cy.findByRole('heading', { level: 2, name: 'Novela policial' }).should(
      'be.visible',
    )
    cy.findByText('4 libros en este género').should('be.visible')
    cy.findAllByRole('article').should('have.length', 4)
    cy.contains('La casa de los espíritus').should('not.exist')

    cy.findByRole('article', { name: 'El nombre de la rosa' }).within(() => {
      cy.findByText('2 de 2 copias prestadas').should('be.visible')
      cy.findByText('0 disponibles').should('be.visible')
      cy.findByRole('list', {
        name: 'Personas con copias prestadas de El nombre de la rosa',
      }).within(() => {
        cy.findByText('Ana Riquelme').should('be.visible')
        cy.findByText('Bruno Soto').should('be.visible')
      })
    })
  })

  it('conserva el género en Redux al navegar a Préstamos y volver al Catálogo', () => {
    cy.visit('/catalogo')
    cy.findByRole('heading', { level: 2, name: 'Realismo mágico' }).should(
      'be.visible',
    )

    cy.findByRole('button', { name: 'Ciencia ficción' }).click()
    cy.findByRole('heading', { level: 2, name: 'Ciencia ficción' }).should(
      'be.visible',
    )
    cy.findByText('10 libros en este género').should('be.visible')
    cy.findAllByRole('article').should('have.length', 10)

    // Salir y volver dentro de la SPA: el store de Redux sigue vivo.
    cy.findByRole('link', { name: 'Préstamos' }).click()
    cy.location('pathname').should('eq', '/')
    cy.findByRole('heading', { level: 1, name: 'Préstamos activos' }).should(
      'be.visible',
    )
    cy.findByRole('heading', { level: 2, name: 'Ana Riquelme' }).should(
      'be.visible',
    )

    cy.findByRole('link', { name: 'Catálogo' }).click()
    cy.location('pathname').should('eq', '/catalogo')
    cy.findByRole('heading', { level: 1, name: 'Catálogo por género' }).should(
      'be.visible',
    )
    cy.findByRole('button', { name: 'Ciencia ficción' }).should(
      'have.attr',
      'aria-pressed',
      'true',
    )
    cy.findByRole('heading', { level: 2, name: 'Ciencia ficción' }).should(
      'be.visible',
    )
    cy.findByText('10 libros en este género').should('be.visible')
    cy.findAllByRole('article').should('have.length', 10)
    cy.contains('Solaris').should('not.exist')
  })
})
