import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../../test/utils.jsx'
import AppLayout from './AppLayout.jsx'

describe('AppLayout', () => {
  it('muestra la Navbar, el main con Outlet y el pie de solo lectura', () => {
    renderWithProviders(<AppLayout />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Navegación principal' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()

    const pie = screen.getByRole('contentinfo')
    expect(pie).toHaveTextContent('Lecturas para Todos')
    expect(pie).toHaveTextContent(
      'Consulta pública de solo lectura. No requiere registro.',
    )
  })
})
