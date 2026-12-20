import { gql } from '@apollo/client'
import { describe, expect, it } from 'vitest'
import { GRAPHQL_URL, crearApolloClient } from './apolloClient.js'

const CATALOGO = gql`
  query Catalogo($genero: String!) {
    catalogo(genero: $genero) {
      isbn
      titulo
      autor
      genero
      copiasTotales
      copiasDisponibles
      prestadoA
    }
  }
`

describe('apolloClient.js — capa GraphQL', () => {
  it('apunta el HttpLink a la URL absoluta /graphql del entorno', () => {
    expect(GRAPHQL_URL).toBe('http://localhost/graphql')
  })

  it('ejecuta la query Catalogo contra MSW y recibe datos derivados', async () => {
    const client = crearApolloClient()

    const { data } = await client.query({
      query: CATALOGO,
      variables: { genero: 'Realismo mágico' },
      fetchPolicy: 'no-cache',
    })

    expect(data.catalogo).toHaveLength(4)
    expect(data.catalogo[0]).toMatchObject({
      titulo: 'La casa de los espíritus',
      copiasTotales: 1,
      copiasDisponibles: 0,
      prestadoA: ['Ana Riquelme'],
    })
  })
})
