import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/utils.jsx'
import Navbar from './Navbar.jsx'

describe('Navbar', () => {
  it('usa Link para la marca y NavLink para las dos secciones', () => {
    renderWithProviders(<Navbar />, { route: '/' })

    const marca = screen.getByRole('link', { name: 'Lecturas para Todos' })
    expect(marca).toHaveAttribute('href', '/')

    const nav = screen.getByRole('navigation', {
      name: 'Navegación principal',
    })
    const prestamos = within(nav).getByRole('link', { name: 'Préstamos' })
    const catalogo = within(nav).getByRole('link', { name: 'Catálogo' })

    expect(prestamos).toHaveAttribute('href', '/')
    expect(catalogo).toHaveAttribute('href', '/catalogo')
    expect(prestamos).toHaveAttribute('aria-current', 'page')
    expect(catalogo).not.toHaveAttribute('aria-current')
  })

  it('marca Catálogo como enlace activo cuando la ruta es /catalogo', () => {
    renderWithProviders(<Navbar />, { route: '/catalogo' })

    const nav = screen.getByRole('navigation', {
      name: 'Navegación principal',
    })
    const prestamos = within(nav).getByRole('link', { name: 'Préstamos' })
    const catalogo = within(nav).getByRole('link', { name: 'Catálogo' })

    expect(catalogo).toHaveAttribute('aria-current', 'page')
    expect(prestamos).not.toHaveAttribute('aria-current')
  })
})
