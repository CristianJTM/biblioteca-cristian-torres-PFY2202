import { gql } from '@apollo/client'

/**
 * Query GraphQL del catálogo filtrado por género.
 * El backend mock trunca a máximo 10 libros por género; el frontend muestra
 * exactamente lo que recibe, sin recortar ni duplicar esa regla.
 */
export const CATALOGO_QUERY = gql`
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
