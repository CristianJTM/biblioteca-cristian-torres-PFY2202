import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import istanbul from 'vite-plugin-istanbul'

/**
 * El plugin de Istanbul SOLO se agrega en el modo `e2e` (`npm run dev:e2e`).
 * Un build normal (`vite build`, mode `production`) o Vitest (mode `test`)
 * nunca cargan el instrumentador, así que `dist/` queda limpio de
 * `__coverage__` y la cobertura E2E no se mezcla con la unitaria.
 */
export default defineConfig(({ mode }) => {
  const plugins = [react()]

  if (mode === 'e2e') {
    plugins.push(
      istanbul({
        cypress: true,
        requireEnv: false,
        checkProd: true,
        include: ['src/**/*.js', 'src/**/*.jsx'],
        exclude: [
          'node_modules/**',
          'src/test/**',
          'src/mocks/**',
          'src/**/*.test.js',
          'src/**/*.test.jsx',
          'src/main.jsx',
        ],
        extension: ['.js', '.jsx'],
      }),
    )
  }

  return {
    plugins,
    // Mismo sourcemap que exige Istanbul para mapear la cobertura E2E.
    // Solo en modo e2e: el build normal no carga sourcemaps ni instrumentación.
    ...(mode === 'e2e' ? { build: { sourcemap: true } } : {}),
    server: {
      port: 5173,
      watch: {
        // Los reportes de cobertura se escriben mientras corre el dev server;
        // no deben disparar recargas ni ruido en la consola de Vite.
        ignored: [
          '**/coverage/**',
          '**/coverage-e2e/**',
          '**/.nyc_output/**',
          '**/cypress/screenshots/**',
          '**/cypress/videos/**',
        ],
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.js'],
      // Origen fijo en jsdom para que las URLs absolutas de api.js y
      // apolloClient.js sean deterministas y MSW en Node las intercepte.
      environmentOptions: {
        jsdom: { url: 'http://localhost/' },
      },
      restoreMocks: true,
      coverage: {
        provider: 'v8',
        reporter: ['text', 'text-summary', 'html', 'json-summary'],
        reportsDirectory: 'coverage',
        include: ['src/**/*.{js,jsx}'],
        exclude: [
          'src/main.jsx',
          'src/mocks/**',
          'src/test/**',
          'src/**/*.test.{js,jsx}',
        ],
        thresholds: {
          lines: 90,
          functions: 90,
          statements: 90,
          branches: 90,
        },
      },
    },
  }
})
