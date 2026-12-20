import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App, { RutasApp } from './App.jsx'
import { renderWithProviders } from './test/utils.jsx'

afterEach(() => {
  window.history.replaceState({}, '', '/')
})

describe('App — Redux Provider + ApolloProvider + React Router integrados', () => {
  it('entra directo a Préstamos sin login y navega a Catálogo y de vuelta con la Navbar', async () => {
    window.history.replaceState({}, '', '/')
    const usuario = userEvent.setup()

    render(<App />)

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Préstamos activos',
      }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()

    const nav = screen.getByRole('navigation', {
      name: 'Navegación principal',
    })

    await usuario.click(within(nav).getByRole('link', { name: 'Catálogo' }))

    expect(window.location.pathname).toBe('/catalogo')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Catálogo por género',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', {
        level: 3,
        name: 'La casa de los espíritus',
      }),
    ).toBeInTheDocument()
    expect(
      within(nav).getByRole('link', { name: 'Catálogo' }),
    ).toHaveAttribute('aria-current', 'page')

    await usuario.click(within(nav).getByRole('link', { name: 'Préstamos' }))

    expect(window.location.pathname).toBe('/')
    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Préstamos activos',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()
  })

  it('una ruta desconocida muestra NotFound y su enlace vuelve a Préstamos', async () => {
    const usuario = userEvent.setup()

    renderWithProviders(<RutasApp />, { route: '/ruta-que-no-existe' })

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'No encontramos esta página',
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('404')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Navegación principal' }),
    ).toBeInTheDocument()

    await usuario.click(
      screen.getByRole('link', { name: 'Volver a los préstamos' }),
    )

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Préstamos activos',
      }),
    ).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { level: 2, name: 'Ana Riquelme' }),
    ).toBeInTheDocument()
  })

  it('el alias /prestamos también renderiza la vista de Préstamos dentro de AppLayout', async () => {
    renderWithProviders(<RutasApp />, { route: '/prestamos' })

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Préstamos activos',
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
