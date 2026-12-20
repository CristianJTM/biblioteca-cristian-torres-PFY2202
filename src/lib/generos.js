/**
 * Metadatos de los géneros que ofrece el catálogo.
 *
 * Los nombres coinciden con `genero` en la fuente de datos del mock. El
 * `lomo` es una clase Tailwind literal: codifica el género con color en toda
 * la interfaz (no es decoración) y el JIT de Tailwind la detecta por estar
 * escrita como cadena completa.
 */
export const GENERO_INICIAL = 'Realismo mágico'

export const GENEROS = [
  {
    nombre: 'Realismo mágico',
    lomo: 'bg-lomo-ciruela',
    descripcion:
      'Lo cotidiano se abre a lo imposible: memorias, familias y pueblos que no terminan de soltar sus secretos.',
  },
  {
    nombre: 'Novela policial',
    lomo: 'bg-lomo-mostaza',
    descripcion:
      'Un misterio, pistas dispersas y una verdad que se resiste hasta la última página.',
  },
  {
    nombre: 'Ciencia ficción',
    lomo: 'bg-lomo-azul',
    descripcion:
      'Otros mundos y futuros posibles para mirar con distancia el presente.',
  },
]

/** Devuelve los metadatos de un género, o `undefined` si no existe. */
export function obtenerGenero(nombre) {
  return GENEROS.find((genero) => genero.nombre === nombre)
}
