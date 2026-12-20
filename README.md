# Lecturas para Todos

Sistema de gestión de biblioteca **de solo lectura** para la Evaluación Final Transversal de **Desarrollo Frontend II (PFY2202)**, Semana 9.

Permite consultar quién tiene cada libro en préstamo y explorar el catálogo filtrado por género, con copias prestadas/disponibles y las personas que tienen cada copia. **No tiene login ni operaciones de creación, edición o eliminación**: se entra directo a la página principal y todo el sistema es de consulta.

---

## Stack y versiones instaladas

| Tecnología | Versión instalada | Uso en el proyecto |
|---|---|---|
| React | 18.3.1 | UI con componentes funcionales y hooks |
| Vite | 5.4.21 | Dev server y build de producción |
| `@vitejs/plugin-react` | 4.7.0 | Transformación JSX / Fast Refresh |
| React Router | 7.18.8 | Rutas y navegación interna (`react-router`) |
| Redux Toolkit | 2.16.0 | `configureStore` + `createSlice` para el filtro de género |
| React Redux | 9.3.2 | `Provider`, `useSelector`, `useDispatch` |
| Apollo Client | 3.13.8 | Cliente GraphQL (`useQuery`, `InMemoryCache`) |
| `graphql` | 16.15.0 | Lenguaje de consultas GraphQL |
| MSW | 2.15.0 | Backend mock: REST + GraphQL (Service Worker en navegador, `msw/node` en tests) |
| Tailwind CSS | 3.4.19 | Todo el estilizado, responsive y tokens de diseño |
| PostCSS / Autoprefixer | 8.5.35 / 10.7.1 | Pipeline de Tailwind |
| `@fontsource-variable/bricolage-grotesque` | 5.3.2 | Fuente display autoalojada (offline) |
| `@fontsource-variable/instrument-sans` | 5.3.1 | Fuente de texto y datos autoalojada (offline) |
| Vitest | **3.2.4** | Runner de tests unitarios (compatible con Vite 5) |
| `@vitest/coverage-v8` | 3.2.4 | Cobertura unitaria con V8 |
| jsdom | 25.0.1 | Entorno DOM para los tests unitarios |
| `@testing-library/react` | 16.3.3 | Render y consultas accesibles en tests |
| `@testing-library/dom` | 10.4.2 | Utilidades DOM de Testing Library |
| `@testing-library/jest-dom` | 6.9.1 | Matchers de DOM (`toBeVisible`, `toHaveAttribute`, etc.) |
| `@testing-library/user-event` | 14.6.15 | Interacciones realistas (click, teclado) |
| Cypress | 16.6.0 | Tests E2E en navegador real |
| `@testing-library/cypress` | 10.1.3 | Selectores accesibles (`findByRole`, `findByText`, etc.) |
| `vite-plugin-istanbul` | 6.0.2 | Instrumentación de código **solo** en modo `e2e` |
| `@cypress/code-coverage` | **4.1.3** | Recolección y reporte de cobertura E2E (requiere v4 por Cypress 16) |
| `nyc` | 18.0.0 | Merge y reporte HTML/LCOV/text de la cobertura E2E |
| `gh-pages` | 6.3.0 | Publicación del build en la rama `gh-pages` para GitHub Pages |

**Notas de versiones:**
- **Vitest 3.2.4**: se actualizó desde 2.1.9 para mantener compatibilidad con Vite 5 y un mejor manejo de globals; el proyecto sigue fijado en **Vite 5.4.21**.
- **`@cypress/code-coverage` 4.1.3**: Cypress 16 eliminó `Cypress.env()`; la v3 del plugin fallaba al cargarse. La v4 usa `Cypress.expose()` y funciona con `expose.codeCoverage` en `cypress.config.js`.
- **Entorno probado:** Node `v24.19.0`, npm `11.17.0`, Windows 11. Cypress 16 requiere Node 22/24+.

---

## Caso y alcance

La biblioteca **"Lecturas para Todos"** necesita un sistema de consulta sin autenticación que muestre:

a. **Usuarios con sus libros en préstamo**: nombre del usuario, título, autor, ISBN, fecha de préstamo y fecha de devolución.
b. **Libros filtrados por género** (máximo 10 por género): copias totales, copias prestadas/disponibles, detalle del libro y usuarios que tienen copias prestadas actualmente.

**Restricciones respetadas:**
- Sin login ni pantallas de autenticación.
- Sin crear, editar ni eliminar registros (tampoco hay endpoints para eso).
- Backend 100 % mockeado con MSW; no hay servidor real.
- Solo lectura: las únicas acciones son navegar, filtrar por género y reintentar una carga fallida.

---

## Identidad visual

La dirección visual evita el cliché "madera + serif + sepia" y se apoya en la biblioteca pública como servicio cívico y luminoso:

- **Paleta propia** (`tailwind.config.js`): `papel` `#F6F7F5`, `tinta` `#16242D`, `sello` `#B42318`, `hoja` `#2F7A52`, y colores de **lomo por género** (`lomo-ciruela` `#7A3B5E`, `lomo-mostaza` `#C98A1B`, `lomo-azul` `#2E5E73`). El color codifica información real (género / disponible / alerta), no decora.
- **Tipografía**: *Bricolage Grotesque Variable* para títulos y *Instrument Sans Variable* para texto y datos; fechas e ISBN con `font-variant-numeric: tabular-nums` para alinear columnas.
- **Concepto**: la vista de préstamos es un *registro* agrupado por persona con cabeceras oscuras y fechas tabuladas; el catálogo es una *fila-estante* donde cada libro tiene un lomo de color a la izquierda.
- **Accesibilidad y movimiento**: foco visible, `role="status"` con `aria-live` para cargas, `role="alert"` para errores, `aria-pressed` en el filtro, `aria-current="page"` en la navegación, y respeto a `prefers-reduced-motion`.

---

## Vistas y cumplimiento del enunciado

| Ruta | Vista | Qué muestra |
|---|---|---|
| `/` (y alias `/prestamos`) | **Préstamos activos** | Los 15 préstamos agrupados en 8 usuarios; por cada fila: título, autor, ISBN, fecha de préstamo y fecha de devolución (`dd-mm-aaaa`). |
| `/catalogo` | **Catálogo por género** | Filtro de género (Redux) + hasta 10 libros del género; por libro: título, autor, ISBN, género, copias prestadas/totales, copias disponibles y nombres de quienes tienen copias prestadas. |
| `*` | **404** | Página "No encontramos esta página" con enlace de vuelta a Préstamos. |

### Vista de préstamos (REST)
- Consume `GET /api/prestamos` a través del hook `usePrestamos` (nunca `fetch` dentro de componentes).
- Agrupa la lista plana por `usuario` con `agruparPorUsuario` y muestra un artículo accesible por persona: `Préstamos de Ana Riquelme`.
- Cada fila incluye `<time dateTime="YYYY-MM-DD">` con el valor ISO y el texto formateado `dd-mm-aaaa` (ej.: `03-11-2026`).
- Estados cubiertos: **cargando** (spinner), **error con Reintentar**, **vacío** y **datos**.
- Ejemplo real: Ana Riquelme tiene 2 préstamos (`La casa de los espíritus` y `El nombre de la rosa`); Elena Vargas tiene 1 (`1984`).

### Vista de catálogo (GraphQL + Redux)
- El género activo **solo** vive en Redux (`generoSeleccionado`, inicial `'Realismo mágico'`).
- `FiltroGenero` lee el género con `useSelector` y lo cambia con `useDispatch(setGenero(...))`; no tiene `useState` local.
- `Catalogo` lee el mismo selector y pasa `variables: { genero }` a `useQuery(CATALOGO_QUERY)`.
- El backend mock trunca a **máximo 10 libros por género**; el frontend no recorta nada.
- Cada libro muestra:
  - Título, autor, ISBN y género (con lomo de color).
  - `2 de 3 copias prestadas` y `1 disponible` (singular/plural y color semántico).
  - Lista "En préstamo a" con los nombres actuales, o el mensaje "Nadie tiene copias prestadas de este libro.".
- Casos de datos: Realismo mágico (4), Novela policial (4), Ciencia ficción (11, se muestran 10 y **Solaris** queda fuera por el truncado del handler).
- Estados cubiertos: **cargando**, **error GraphQL con Reintentar**, **vacío** (`[]` para un género sin libros) y **datos**.

### Navegación y layout
- `AppLayout` = `Navbar` + `<Outlet />` + pie de solo lectura.
- `Navbar` usa `Link` para la marca y `NavLink` para `Préstamos` y `Catálogo` (importados desde `react-router`, nunca `<a href>`).
- `App.jsx` anida `Provider` (Redux) → `ApolloProvider` → `BrowserRouter` → `RutasApp`.
- `BrowserRouter` usa `basename={BASE_URL}`: en desarrollo la base es `/` y en GitHub Pages es `/biblioteca-cristian-torres-PFY2202/`, de modo que las rutas, `Link`/`NavLink` y los enlaces profundos funcionan igual en ambos entornos.

---

## Contratos de la API mock (MSW)

### Fuente única de datos: `src/mocks/catalogo.js`

**19 libros**, **3 géneros**, **8 usuarios** y **15 préstamos activos**. Solo se almacenan datos primarios:

```js
// Libros (NO guardan copiasDisponibles ni copiasPrestadas)
{ isbn, titulo, autor, genero, copiasTotales }

// Usuarios
{ id, nombre }

// Préstamos activos
{ usuarioId, isbn, fechaPrestamo, fechaDevolucion }
```

Los campos derivados se calculan con funciones puras, nunca con campos duplicados:

- `copiasPrestadas(isbn)` = cantidad de préstamos activos de ese ISBN.
- `copiasDisponibles(isbn)` = `copiasTotales - copiasPrestadas`.
- `prestadoA(isbn)` = nombres de usuarios con préstamo activo de ese ISBN.
- `construirLibro(libro)` = objeto `Libro` del contrato GraphQL.
- `listarPrestamos()` = lista plana del contrato REST.

| Género | Libros | Detalle de ejemplo |
|---|---:|---|
| Realismo mágico | 4 | `La casa de los espíritus`: 1 copia total, 0 disponibles, prestada a Ana Riquelme. |
| Novela policial | 4 | `El nombre de la rosa`: 2 copias, 0 disponibles, prestadas a Ana Riquelme y Bruno Soto. |
| Ciencia ficción | 11 | `Dune`: 3 copias, 1 disponible, prestadas a Bruno Soto y Camila Fuentes. `Solaris` es el libro 11 y queda fuera del corte de 10. |

### REST — `GET /api/prestamos`

- Handler: `http.get('*/api/prestamos', ...)` con `delay(1000)`.
- **200** → array de préstamos activos:

```json
[
  {
    "usuario": "Ana Riquelme",
    "libro": {
      "titulo": "La casa de los espíritus",
      "autor": "Isabel Allende",
      "isbn": "978-84-01-24283-1"
    },
    "fechaPrestamo": "2026-11-03",
    "fechaDevolucion": "2026-11-17"
  }
]
```

- **500** → `{ "error": "Error del servidor" }` cuando la URL de la página incluye `?fail=500` (interruptor de demo: hace fallar la primera petición; al reintentar responde normal). En desarrollo con `StrictMode` se consumen dos fallos para que el visible sea el segundo.
- Consumidor: `src/lib/api.js` (`pedirJson`, `ApiError`) + `src/hooks/usePrestamos.js`.

### GraphQL — `POST /graphql`

```graphql
type Libro {
  isbn: ID!
  titulo: String!
  autor: String!
  genero: String!
  copiasTotales: Int!
  copiasDisponibles: Int!
  prestadoA: [String!]!
}

type Query {
  catalogo(genero: String!): [Libro!]!
}
```

```graphql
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
```

- Handler: `graphql.query('Catalogo', ...)` con `delay(1000)` y `MAX_LIBROS_POR_GENERO = 10` aplicado en el handler (`slice(0, 10)`).
- Género sin libros (p. ej. `Poesía`) → `{ "data": { "catalogo": [] } }`, sin errores.
- Consumidor: `src/graphql/catalogo.js` + `src/pages/Catalogo.jsx` con `useQuery` de Apollo Client.
- Configuración Apollo: `HttpLink` a `${BASE_URL}graphql` (URL absoluta calculada en `src/lib/entorno.js`) + `InMemoryCache`.

### Handlers de error reutilizables

`src/mocks/handlers.js` exporta también `handlersErrorPrestamos()` y `handlersErrorCatalogo()` (500 REST y errores GraphQL respectivamente) para reutilizarlos desde pruebas o demos. Los tests unitarios los usan con `server.use(...)` y los specs E2E construyen sus overrides con la misma API pública de MSW (`http.get` / `graphql.query`).

---

## Arquitectura

### Estructura

```text
src/
├─ mocks/
│  ├─ catalogo.js          ← fuente única: libros, usuarios, préstamos y derivados
│  ├─ handlers.js          ← REST (préstamos) + GraphQL (catálogo por género)
│  └─ browser.js           ← setupWorker(...handlers)
├─ store/
│  ├─ index.js             ← configureStore + fábrica crearStore(preloadedState)
│  ├─ generoSlice.js       ← estado UI del filtro (generoSeleccionado, setGenero)
│  └─ generoSlice.test.js
├─ lib/
│  ├─ api.js               ← pedirJson, ApiError, API_BASE
│  ├─ entorno.js           ← URLs absolutas según entorno (navegador / Node)
│  ├─ apolloClient.js      ← crearApolloClient + singleton
│  ├─ fechas.js            ← formatearFecha ISO → dd-mm-aaaa (es-CL, UTC)
│  └─ generos.js           ← metadatos de géneros (nombre, lomo, descripción)
├─ hooks/
│  └─ usePrestamos.js      ← fetch REST + loading/error/refetch + AbortController
├─ graphql/
│  └─ catalogo.js          ← query Catalogo
├─ pages/
│  ├─ Prestamos.jsx        ← vista de préstamos (REST)
│  ├─ Catalogo.jsx         ← vista de catálogo por género (GraphQL + Redux)
│  └─ NotFound.jsx
├─ components/
│  ├─ layout/
│  │  ├─ AppLayout.jsx     ← Navbar + Outlet + footer
│  │  └─ Navbar.jsx
│  └─ ui/
│     ├─ LoadingSpinner.jsx
│     ├─ ErrorMessage.jsx
│     ├─ PrestamoRow.jsx
│     ├─ UsuarioPrestamo.jsx
│     ├─ LibroCard.jsx
│     └─ FiltroGenero.jsx
├─ test/
│  ├─ setup.js             ← jest-dom + MSW server + cleanup + puente AbortSignal
│  ├─ server.js            ← setupServer(...handlers)
│  └─ utils.jsx            ← renderWithProviders (Redux + Apollo + Router)
├─ App.jsx                 ← Redux Provider + ApolloProvider + BrowserRouter + rutas
├─ App.test.jsx
├─ main.jsx                ← enableMocking() antes de montar React
└─ index.css

cypress/
├─ e2e/
│  ├─ 01-navegacion.cy.js
│  ├─ 02-prestamos-datos.cy.js
│  ├─ 03-filtro-genero.cy.js
│  └─ 04-manejo-errores.cy.js
└─ support/
   ├─ commands.js
   └─ e2e.js
scripts/
├─ build-pages.mjs         ← build con base del repo + 404.html + .nojekyll
└─ e2e.mjs                 ← runner: limpia cobertura, levanta dev:e2e, corre Cypress
cypress.config.js
.nycrc.json
vite.config.js
tailwind.config.js
postcss.config.js
index.html
```

### Qué vive en Redux (y qué NO)

| Estado | Dónde vive | Por qué |
|---|---|---|
| **Género seleccionado del catálogo** | **Redux Toolkit** (`store/generoSlice.js`) | Es estado UI compartido entre el filtro y la vista, debe sobrevivir a la navegación entre rutas y su cambio debe disparar una nueva consulta GraphQL. |
| Datos de préstamos (REST) | Hook `usePrestamos` (estado local del hook) | Son datos de servidor con su propio ciclo `loading/error/data/retry`; no se duplican en el store. |
| Catálogo (GraphQL) | Caché de Apollo Client (`InMemoryCache`) | Apollo ya gestiona caché, loading, errores y refetch por variables. Meterlo en Redux duplicaría la fuente de verdad y obligaría a sincronizar caché a mano. |
| Loading/error de vistas | Respuesta de Apollo / hook REST | Se derivan de la petición en curso, no son estado global. |

**Slice (`src/store/generoSlice.js`):**

```js
estadoInicial = { generoSeleccionado: 'Realismo mágico' }

reducers: {
  setGenero(state, action) {
    state.generoSeleccionado = action.payload
  }
}

// Acción:    setGenero('Ciencia ficción')
// Selector:  selectGeneroSeleccionado(state) → state.genero.generoSeleccionado
```

- `store/index.js`: `configureStore({ reducer: { genero: generoReducer } })` y fábrica `crearStore(preloadedState)` para tests.
- `App.jsx` envuelve la app con `<Provider store={store}>`.
- `FiltroGenero` marca el botón activo con `aria-pressed` y despacha `setGenero`; `Catalogo` lee `genero` con `useSelector` y lo pasa como variable a `useQuery`.
- La prueba clave está en `src/pages/Catalogo.test.jsx`: un test captura las `variables` que recibe MSW y verifica que cambian de `{ genero: 'Novela policial' }` a `{ genero: 'Ciencia ficción' }` tras un `dispatch` externo al store, demostrando que la variable viene de Redux y no de un `useState` local.

### Capa REST

`usePrestamos()`:
- `loading` arranca en `true`, `error` en `null`, `prestamos` en `[]`.
- `pedirJson(URL, { signal })` con `AbortController`; al desmontar o reintentar se aborta la petición pendiente.
- Ignora `AbortError` y respuestas que llegan después de desmontar.
- `refetch()` incrementa un contador de intento y dispara una petición nueva; la UI lo usa como **Reintentar**.

### Decisiones de accesibilidad y semántica

- Un `<article aria-label="Préstamos de …">` por usuario y un `<article aria-labelledby="libro-ISBN">` por libro.
- Filtro dentro de `role="group" aria-label="Filtrar catálogo por género"`.
- `LoadingSpinner`: `role="status"`, `aria-live="polite"` y `aria-label` con el mensaje.
- `ErrorMessage`: `role="alert"`, `h2` con el título y botón solo si hay `onReintentar`.
- Fechas envueltas en `<time dateTime="…">` con el valor ISO original.
- Todos los estilos son utilidades Tailwind; `focus-visible` global y soporte a `prefers-reduced-motion`.

---

## Testing unitario (Vitest + RTL + MSW)

- **Configuración:** `vite.config.js` (`test.environment: 'jsdom'`, `globals: true`, `setupFiles: ./src/test/setup.js`).
- **MSW en Node:** `src/test/server.js` reutiliza `crearHandlers({ delayMs: 0, fallosIniciales: 1 })` — los mismos handlers que el navegador, sin los 1000 ms de espera.
- **`src/test/setup.js`:** `@testing-library/jest-dom/vitest`, `cleanup` y `server.resetHandlers()` después de cada test.
- **`renderWithProviders(ui, options)`:** monta `Provider` (Redux) + `ApolloProvider` + `MemoryRouter`; crea un **store nuevo** y un **cliente Apollo nuevo** por llamada para que no haya fugas de estado entre tests. Acepta `store`, `client`, `route` y `path`.
- **Slice aislado:** `generoSlice.test.js` prueba el reducer puro (sin Provider, sin React, sin store): estado inicial, `setGenero`, inmutabilidad y acción desconocida.
- **Componentes conectados:** `FiltroGenero.test.jsx`, `Catalogo.test.jsx` y `App.test.jsx` usan el store real de test (no mockeado).
- **Cobertura:** `@vitest/coverage-v8`; se excluyen `src/mocks/**`, `src/test/**`, `src/main.jsx` y los archivos `*.test.*` del denominador. Umbral global: **90 %** en statements, branches, functions y lines.

### Cobertura unitaria real

Ejecución: `npm run test:coverage` (19-12-2026) — **22 archivos de test, 81 tests pasando**.

| Métrica | Cobertura | Cubierto / Total |
|---|---:|---:|
| Statements | **99.85 %** | 668 / 669 |
| Branches | **97.24 %** | 106 / 109 |
| Functions | **100 %** | 27 / 27 |
| Lines | **99.85 %** | 668 / 669 |

Detalle por archivo: todos al 100 % en las cuatro métricas salvo:
- `src/pages/Catalogo.jsx`: 98.57 % statements/lines, 94.73 % branches (única línea sin cubrir: rama de respaldo de descripción, línea 90).
- `src/lib/entorno.js`: 33.33 % branches (rama de origen Node vs. navegador; no se ejecuta en jsdom).

Reporte HTML generado en `coverage/index.html` (ignorado por git).

---

## Testing E2E (Cypress 16 + cobertura real)

### Infraestructura de cobertura E2E

1. **Instrumentación solo en modo E2E:** `vite.config.js` agrega `vite-plugin-istanbul` únicamente cuando `mode === 'e2e'`, con `checkProd: true` y `requireEnv: false`. Un `npm run build` normal (modo `production`) **no** carga el plugin. Verificado: `grep -r "__coverage__" dist/` → **0 coincidencias**.
2. **Dev server E2E:** `npm run dev:e2e` = `vite --mode e2e --host 127.0.0.1 --port 5173 --strictPort`. El host IPv4 explícito evita el desajuste IPv6/IPv4 de Windows.
3. **Cypress:** `cypress.config.js` con `baseUrl: 'http://127.0.0.1:5173'`, `defaultCommandTimeout: 8000` (por los `delay(1000)` de MSW), `supportFile: 'cypress/support/e2e.js'` y `setupNodeEvents` que registra `@cypress/code-coverage/task`.
4. **Recolección:** `cypress/support/e2e.js` importa `@testing-library/cypress/add-commands`, `@cypress/code-coverage/support` y `commands.js`. La app instrumentada expone `window.__coverage__`; el plugin lo envía a las tareas de Node.
5. **Configuración de Cypress 16 para el plugin:** `expose.codeCoverage = { expectFrontendCoverageOnly: true, checkCoverage: true }` (la app no tiene backend real: MSW corre en el navegador).
6. **Merge y reporte con nyc (`.nycrc.json`):**
   - `all: true`, `include: ["src/**/*.js", "src/**/*.jsx"]`, `extension: [".js", ".jsx"]`.
   - `exclude: ["src/main.jsx", "src/mocks/**", "src/test/**", "src/**/*.test.js", "src/**/*.test.jsx"]`.
   - `parserPlugins: ["jsx"]` para que nyc pueda procesar los archivos que no fueron cargados.
   - `reporter: ["text", "text-summary", "html", "lcov"]`, `report-dir: "coverage-e2e"`, `temp-dir: ".nyc_output"`.
   - **Umbrales:** `statements: 50`, `branches: 50`, `functions: 50`, `lines: 50`. Con `checkCoverage: true`, `@cypress/code-coverage` los aplica al final de `cypress run` y falla la corrida si no se cumplen.
7. **Runner `scripts/e2e.mjs` (`npm run test:e2e`):**
   - Borra `.nyc_output/` y `coverage-e2e/` antes de cada corrida (sin mezclar datos viejos).
   - Levanta `npm run dev:e2e`, espera `http://127.0.0.1:5173/`, ejecuta `npx cypress run` (o `open` con `--open`) y apaga el servidor en `finally` (árbol de procesos con `taskkill /T /F` en Windows).
   - Acepta argumentos extra para ejecutar un spec aislado: `npm run test:e2e -- --spec cypress/e2e/01-navegacion.cy.js`.

### Trazabilidad de la cobertura E2E

- El reporte se genera desde `window.__coverage__` instrumentado por Istanbul y se consolida en `coverage-e2e/index.html` (con desglose por archivo y línea) y `coverage-e2e/lcov.info`.
- `.nyc_output/out.json` contiene los contadores acumulados de los 4 specs.
- `npx nyc report --reporter=text-summary` leído desde disco reproduce exactamente las métricas de abajo.
- `dist/` no contiene `__coverage__`: la instrumentación no contamina el build normal.
- La suite completa se corrió **2 veces consecutivas** con resultados idénticos y 0 fallos.

### Patrón `window.msw.worker.use()` en lugar de `cy.intercept()`

MSW en el navegador se ejecuta como **Service Worker**: intercepta `fetch` dentro del navegador y responde localmente. Por eso las peticiones de la app **no llegan a la capa de red/proxy que usa `cy.intercept()`**, y este no es fiable para simular fallos sobre ellas. En su lugar:

- `src/main.jsx` espera a que `worker.start()` resuelva y expone `window.msw = { worker }` (solo cuando el mocking está activo, es decir, siempre en esta app sin backend real).
- Los specs que necesitan un error llaman a **`win.msw.worker.use(handler)`** con un handler de MSW (`http.get('*/api/prestamos', …)` o `graphql.query('Catalogo', …)`), que se antepone a los handlers del worker dentro del **mismo runtime** de MSW.
- Para restaurar los handlers originales se llama a **`win.msw.worker.resetHandlers()`** (y `afterEach` en `04-manejo-errores.cy.js` actúa como red de seguridad si un test falla antes de su reset explícito).
- **Sincronización con el worker:** primero se espera contenido real respaldado por MSW (p. ej. el encabezado `Ana Riquelme`), lo que garantiza que `worker.start()` ya terminó y que `window.msw` existe; recién entonces se accede a `window.msw.worker`. No se consulta `window.msw` inmediatamente después de `cy.visit()`.
- No se usa `cy.intercept()` en ningún spec ni `cy.wait(número)` arbitrario; todas las esperas son aserciones reintentables de Testing Library/Cypress.

### Cobertura E2E real

Ejecución: `npm run test:e2e` (19-12-2026) — **4 specs, 7 tests, 7 passing, 0 failing**; dos corridas completas consecutivas (~25 s cada una) con métricas idénticas y sin flakiness.

| Métrica | Cobertura | Cubierto / Total |
|---|---:|---:|
| Statements | **97.98 %** | 146 / 149 |
| Branches | **77.63 %** | 59 / 76 |
| Functions | **100 %** | 44 / 44 |
| Lines | **98.48 %** | 130 / 132 |

**Lectura de las métricas:** la cobertura E2E es más baja en **branches** porque algunos estados se ejercitan solo en los tests unitarios (por ejemplo, `ErrorMessage` sin botón, `LoadingSpinner` con mensaje por defecto o los mensajes alternativos de red en `api.js`). El cálculo incluye todos los archivos de aplicación instrumentados; no se excluyen del denominador para inflar el porcentaje.

Artefactos: `coverage-e2e/index.html`, `coverage-e2e/lcov-report/index.html`, `coverage-e2e/lcov.info`, `.nyc_output/out.json` (todos ignorados por git).

### Los 4 specs E2E

| Spec | Tests | Flujo que cubre | Asserts clave |
|---|---:|---|---|
| `01-navegacion.cy.js` | 2 | `/` → Préstamos sin login → Navbar a Catálogo → clic en la marca para volver; ruta inexistente → 404 → enlace de vuelta a Préstamos. | Spinner de carga, `aria-current="page"` en el NavLink activo, `La casa de los espíritus` en Catálogo, `input[type=password]` inexistente, título 404 y retorno a `Ana Riquelme`. |
| `02-prestamos-datos.cy.js` | 1 | Vista de préstamos con los datos exactos del contrato REST. | 8 usuarios (`article`), 15 préstamos; Ana Riquelme con 2 filas: `La casa de los espíritus` / Isabel Allende / `978-84-01-24283-1` / `03-11-2026` → `17-11-2026` y `El nombre de la rosa` / Umberto Eco / `05-11-2026` → `19-11-2026`; Dune en los grupos de Bruno Soto y Camila Fuentes; Elena Vargas con `1 préstamo` (`1984`). |
| `03-filtro-genero.cy.js` | 2 | Catálogo filtrado por género desde Redux: género inicial, cambio a Ciencia ficción, cambio a Novela policial, y persistencia del género al navegar Préstamos → Catálogo. | Realismo mágico inicial (4 libros) con La casa (`1 de 1 copia prestada`, `0 disponibles`, Ana Riquelme) y Pedro Páramo (`Nadie tiene copias prestadas…`); Ciencia ficción con **10 artículos**, `Solaris` ausente, Dune con `2 de 3 copias prestadas`, `1 disponible`, Bruno Soto y Camila Fuentes; Novela policial con 4 artículos y `El nombre de la rosa` (`2 de 2 copias prestadas`, `0 disponibles`); `aria-pressed` correcto y género conservado al volver. |
| `04-manejo-errores.cy.js` | 2 | Error REST y error GraphQL inyectados con `window.msw.worker.use()`; recuperación tras `resetHandlers()` + `Reintentar`; `afterEach` con reset de seguridad. | REST: alert con `No pudimos cargar los préstamos.` y `Error del servidor`, botón Reintentar, sin artículos → tras reset y reintento reaparece `Ana Riquelme` y el resumen de 15 préstamos. GraphQL: alert con `No pudimos cargar el catálogo.` y `El catálogo no está disponible en este momento.`, sin artículos → tras reset y reintento aparecen `Realismo mágico` y los 4 libros. |

---

## Cómo correr todo

Requisitos: **Node 22 o 24+** (probado con Node 24.19.0) y npm. En la primera instalación, si Cypress no descargó su binario:

```bash
npm install
npx cypress verify
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta la app en desarrollo con Vite (`http://localhost:5173`). MSW se inicia antes de montar React. |
| `npm run build` | Build de producción en `dist/`; **no** incluye instrumentación de Istanbul ni `__coverage__`. |
| `npm run build:pages` | Build para GitHub Pages con base `/biblioteca-cristian-torres-PFY2202/`; genera además `404.html` y `.nojekyll` en `dist/`. |
| `npm run deploy` | Ejecuta `build:pages` y publica `dist/` en la rama `gh-pages` remota (sin historial acumulado). |
| `npm run preview` | Sirve el build de producción localmente. |
| `npm run test` | Ejecuta la suite unitaria completa con Vitest (`vitest run`). |
| `npm run test:watch` | Vitest en modo watch. |
| `npm run test:coverage` | Vitest + cobertura V8; aplica umbrales 90 % y genera `coverage/index.html`. |
| `npm run test:e2e` | Limpia `.nyc_output/` y `coverage-e2e/`, levanta `dev:e2e` en `127.0.0.1:5173`, corre los 4 specs en Cypress headless, aplica umbrales 50 % y genera `coverage-e2e/` (HTML + LCOV + text-summary). |
| `npm run test:e2e:open` | Igual pero abre Cypress en modo interactivo. |
| `npm run test:e2e -- --spec cypress/e2e/01-navegacion.cy.js` | Ejecuta solo el spec indicado (útil para depurar). |

> Si el puerto `5173` está ocupado en IPv4 (`127.0.0.1`) por otro proceso, `dev:e2e` falla con `--strictPort`. Cierra ese proceso antes de correr E2E. El servidor E2E es apagado automáticamente al finalizar la corrida.

### Demostración manual rápida

```bash
npm run dev
# Abrir http://localhost:5173

# Error REST de demostración (?fail=500): la primera carga falla y Reintentar recupera
# http://localhost:5173/?fail=500
```

Flujo sugerido: entrar a `/`, ver los préstamos agrupados → ir a **Catálogo** → cambiar entre los tres géneros y comprobar el lomo de color, las copias y las personas que tienen cada libro → visitar `/cualquier-ruta` para ver el 404.

---

## Publicación en GitHub Pages

Sitio publicado: **https://cristianjtm.github.io/biblioteca-cristian-torres-PFY2202/**

```bash
npm run deploy   # build:pages + publicación en la rama gh-pages
```

`scripts/build-pages.mjs` prepara el sitio para servir bajo el subdirectorio del repositorio:
1. Ejecuta `vite build --base /biblioteca-cristian-torres-PFY2202/` para que los assets, las fuentes, `mockServiceWorker.js`, las llamadas REST y GraphQL resuelvan bajo el subpath. El `base` puede sobreescribirse con `PAGES_BASE=/otro/ npm run build:pages`.
2. Copia `dist/index.html` a `dist/404.html`: GitHub Pages sirve ese archivo para rutas desconocidas y la SPA arranca igual (un enlace profundo como `/catalogo` o un refresh no rompen la navegación).
3. Escribe `dist/.nojekyll` para que Jekyll no procese el build.
4. `gh-pages -d dist --dotfiles --no-history -b gh-pages` publica `dist/` en la rama `gh-pages` remota (rama de un solo commit, sin build acumulado). `dist/` sigue ignorado en `main`.

`App.jsx` usa `basename={BASE_URL}` para que el mismo código funcione en desarrollo (`/`) y en Pages (`/biblioteca-cristian-torres-PFY2202/`). El Service Worker de MSW se registra bajo `${BASE_URL}mockServiceWorker.js` y su scope cubre el subdirectorio del sitio, por lo que el backend mock sigue funcionando en el deploy.

**Configuración de GitHub (una sola vez):** en el repositorio, **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `gh-pages` → `/ (root)` → Save**. La rama `gh-pages` la crea/actualiza `npm run deploy`.

---

## Decisiones técnicas y lecciones aplicadas

- **React Router v7** se importa desde `react-router` (no `react-router-dom`); la navegación interna usa `Link`/`NavLink`.
- **`window.msw` solo tras `worker.start()`:** el `main.jsx` monta React en `.finally()` después de iniciar MSW y expone `window.msw = { worker }`; por eso los E2E esperan primero datos reales antes de tocar el worker.
- **jsdom + undici + `AbortSignal`:** en tests unitarios, una señal de `AbortController` de jsdom no pasa la validación del `fetch` de Node/MSW (`RequestInit: Expected signal … to be an instance of AbortSignal`). `src/test/setup.js` instala un puente **solo de tests** que quita la señal jsdom antes de que MSW la valide; los tests de aborto espían `fetch` directamente y verifican `signal.aborted`.
- **URLs absolutas en Node:** `src/lib/entorno.js` resuelve `API_BASE` y `GRAPHQL_URL` con origen fijo (`http://localhost/`) en jsdom y con `window.location.origin` en navegador; `environmentOptions.jsdom.url` fija el origen de las pruebas.
- **`delay(1000)` vs. tests unitarios:** el contrato de la demo espera 1 s; `crearHandlers({ delayMs: 0 })` permite tests instantáneos sin cambiar el comportamiento del navegador.
- **IPv4/IPv6 en Windows:** `dev:e2e` escucha en `127.0.0.1` con `--strictPort` y Cypress apunta a esa misma URL; `scripts/e2e.mjs` espera el puerto antes de lanzar Cypress y mata el árbol con `taskkill /T /F` en Windows.
- **Cypress 16 + code coverage:** `@cypress/code-coverage` v3 usaba `Cypress.env()`, eliminado en Cypress 16; se usa **v4.1.3** con `expose.codeCoverage`. La configuración de cobertura vive en `.nycrc.json` y `vite.config.js` solo agrega Istanbul cuando `mode === 'e2e'`.
- **Watcher de Vite:** `server.watch.ignored` excluye `coverage/`, `coverage-e2e/`, `.nyc_output/` y artefactos de Cypress para que el reporte no provoque recargas durante la corrida E2E.
- **Aislamiento de tests:** `renderWithProviders` crea store y cliente Apollo nuevos por render; `generoSlice.test.js` no usa Provider. El estado del filtro no se filtra entre tests.
- **Solo lectura:** no hay formularios de login ni endpoints de escritura; las únicas interacciones son navegar, cambiar el género y reintentar.

---

## Notas finales

- `public/mockServiceWorker.js` se versiona y no está en `.gitignore`.
- La rama `gh-pages` contiene únicamente el build estático publicado (`index.html`, `404.html`, `mockServiceWorker.js`, assets y fuentes); el código fuente y las pruebas viven en `main`.
- Reportes y artefactos (`coverage/`, `coverage-e2e/`, `.nyc_output/`, `cypress/videos/`, `cypress/screenshots/`, `cypress/downloads/`) se generan localmente y están ignorados.
- Las fuentes autoalojadas de Fontsource están bajo SIL Open Font License 1.1.
