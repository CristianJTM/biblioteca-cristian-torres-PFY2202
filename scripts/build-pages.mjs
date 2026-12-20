/**
 * Build para GitHub Pages.
 *
 * El sitio se publica en https://<usuario>.github.io/<repo>/, así que Vite
 * necesita `base` con el nombre del repositorio para que los assets, el
 * Service Worker de MSW y las URLs de API/GraphQL resuelvan bajo el subpath.
 * Además:
 *  - `404.html` es una copia de `index.html`: GitHub Pages sirve ese archivo
 *    para rutas desconocidas y el SPA arranca igual (los enlaces profundos
 *    como /catalogo sobreviven a un refresh).
 *  - `.nojekyll` evita que Jekyll procese el build.
 *
 * Uso: node scripts/build-pages.mjs
 */
import { spawnSync } from 'node:child_process'
import { copyFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'

const REPO = 'biblioteca-cristian-torres-PFY2202'
// Se puede sobreescribir si el repositorio se renombra: PAGES_BASE=/otro/
const BASE = process.env.PAGES_BASE ?? `/${REPO}/`
const DIST = 'dist'

// Comando en un solo string + shell: en Windows `npx` es un .cmd y Node ya no
// permite lanzarlo con `shell: false`.
const build = spawnSync(`npx vite build --base ${BASE}`, {
  stdio: 'inherit',
  shell: true,
})

if (build.status !== 0) {
  console.error('\n[pages] el build falló; no se generó el sitio.')
  process.exit(build.status ?? 1)
}

copyFileSync(join(DIST, 'index.html'), join(DIST, '404.html'))
writeFileSync(join(DIST, '.nojekyll'), '')

console.log(`\n[pages] build listo con base ${BASE}`)
console.log('[pages] dist/404.html y dist/.nojekyll generados')
