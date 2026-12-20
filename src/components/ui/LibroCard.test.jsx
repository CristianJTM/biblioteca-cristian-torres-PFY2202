import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LIBROS, construirLibro } from '../../mocks/catalogo.js'
import LibroCard from './LibroCard.jsx'

const libro = (titulo) =>
  construirLibro(LIBROS.find((candidato) => candidato.titulo === titulo))

describe('LibroCard', () => {
  it('muestra los datos de Dune, sus copias y las dos personas que lo tienen', () => {
    render(
      <ul>
        <LibroCard libro={libro('Dune')} />
      </ul>,
    )

    const ficha = screen.getByRole('article', { name: 'Dune' })

    expect(
      within(ficha).getByRole('heading', { level: 3, name: 'Dune' }),
    ).toBeInTheDocument()
    expect(within(ficha).getByText('Frank Herbert')).toBeInTheDocument()
    expect(within(ficha).getByText('978-84-450-7370-2')).toBeInTheDocument()
    expect(within(ficha).getByText('Ciencia ficción')).toBeInTheDocument()
    expect(
      within(ficha).getByText('2 de 3 copias prestadas'),
    ).toBeInTheDocument()
    expect(within(ficha).getByText('1 disponible')).toBeInTheDocument()

    const personas = within(ficha).getByRole('list', {
      name: 'Personas con copias prestadas de Dune',
    })
    expect(
      within(personas)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Bruno Soto', 'Camila Fuentes'])

    const lomo = ficha.parentElement.querySelector('span[aria-hidden="true"]')
    expect(lomo).toHaveClass('bg-lomo-azul')
  })

  it('usa el singular y el color de alerta cuando la única copia está prestada', () => {
    render(
      <ul>
        <LibroCard libro={libro('La casa de los espíritus')} />
      </ul>,
    )

    const ficha = screen.getByRole('article', {
      name: 'La casa de los espíritus',
    })

    expect(
      within(ficha).getByText('1 de 1 copia prestada'),
    ).toBeInTheDocument()
    const disponibles = within(ficha).getByText('0 disponibles')
    expect(disponibles).toHaveClass('text-sello')

    const personas = within(ficha).getByRole('list', {
      name: 'Personas con copias prestadas de La casa de los espíritus',
    })
    expect(within(personas).getByText('Ana Riquelme')).toBeInTheDocument()
  })

  it('indica cuando nadie tiene copias prestadas y muestra las disponibles', () => {
    render(
      <ul>
        <LibroCard libro={libro('Pedro Páramo')} />
      </ul>,
    )

    const ficha = screen.getByRole('article', { name: 'Pedro Páramo' })

    expect(
      within(ficha).getByText('0 de 2 copias prestadas'),
    ).toBeInTheDocument()
    const disponibles = within(ficha).getByText('2 disponibles')
    expect(disponibles).toHaveClass('text-hoja')
    expect(
      within(ficha).getByText('Nadie tiene copias prestadas de este libro.'),
    ).toBeInTheDocument()
    expect(within(ficha).queryByRole('list')).not.toBeInTheDocument()
  })

  it('tolera un género desconocido usando el color de línea como lomo', () => {
    const sinGeneroConocido = {
      ...libro('Pedro Páramo'),
      genero: 'Poesía',
    }

    render(
      <ul>
        <LibroCard libro={sinGeneroConocido} />
      </ul>,
    )

    const ficha = screen.getByRole('article', { name: 'Pedro Páramo' })
    expect(within(ficha).getByText('Poesía')).toBeInTheDocument()

    const lomo = ficha.parentElement.querySelector('span[aria-hidden="true"]')
    expect(lomo).toHaveClass('bg-line')
  })
})
