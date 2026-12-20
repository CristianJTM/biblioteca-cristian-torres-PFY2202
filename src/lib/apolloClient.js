import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { urlAbsoluta } from './entorno.js'

export const GRAPHQL_URL = urlAbsoluta('graphql')

/** Un cliente nuevo por app (y uno nuevo por test: caché limpia). */
export function crearApolloClient() {
  return new ApolloClient({
    link: new HttpLink({ uri: GRAPHQL_URL }),
    cache: new InMemoryCache(),
  })
}

export const apolloClient = crearApolloClient()
