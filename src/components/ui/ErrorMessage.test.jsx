import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ErrorMessage from './ErrorMessage.jsx'

describe('ErrorMessage', () => {
  it('muestra el título, el detalle y llama al reintentar', async () => {
    const usuario = userEvent.setup()
    const onReintentar = vi.fn()

    render(
      <ErrorMessage
        titulo="No pudimos cargar los préstamos."
        mensaje="Error del servidor"
        onReintentar={onReintentar}
      />,
    )

    const alerta = screen.getByRole('alert')
    expect(
      within(alerta).getByRole('heading', {
        level: 2,
        name: 'No pudimos cargar los préstamos.',
      }),
    ).toBeInTheDocument()
    expect(alerta).toHaveTextContent('Error del servidor')

    await usuario.click(
      within(alerta).getByRole('button', { name: 'Reintentar' }),
    )

    expect(onReintentar).toHaveBeenCalledTimes(1)
  })

  it('sin props opcionales usa su título por defecto y no muestra botón', () => {
    render(<ErrorMessage />)

    const alerta = screen.getByRole('alert')
    expect(
      within(alerta).getByRole('heading', {
        level: 2,
        name: 'Algo no salió como esperábamos.',
      }),
    ).toBeInTheDocument()
    expect(within(alerta).queryByRole('button')).not.toBeInTheDocument()
    expect(alerta.querySelector('p')).toBeNull()
  })
})
