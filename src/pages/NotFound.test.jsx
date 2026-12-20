import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../test/utils.jsx'
import NotFound from './NotFound.jsx'

describe('NotFound', () => {
  it('explica el 404 y ofrece un Link de vuelta a Préstamos', () => {
    renderWithProviders(<NotFound />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'No encontramos esta página',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(
      screen.getByText(/Puede que el enlace haya cambiado/),
    ).toBeInTheDocument()

    const enlace = screen.getByRole('link', {
      name: 'Volver a los préstamos',
    })
    expect(enlace).toHaveAttribute('href', '/')
  })
})
