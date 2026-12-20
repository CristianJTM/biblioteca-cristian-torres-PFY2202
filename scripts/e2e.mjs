/**
 * Runner E2E: limpia la cobertura previa, levanta el dev server instrumentado
 * (`dev:e2e`), espera a que responda, ejecuta Cypress y apaga el server pase
 * lo que pase.
 *
 * Uso: node scripts/e2e.mjs [--open]
 */
import { spawn, spawnSync } from 'node:child_process'
import { rmSync } from 'node:fs'
import process from 'node:process'

const URL_SERVIDOR = 'http://127.0.0.1:5173/'
const ARGUMENTOS = process.argv.slice(2)
const ABIERTO = ARGUMENTOS.includes('--open')
// Argumentos extra (p. ej. `--spec cypress/e2e/01-navegacion.cy.js`) se pasan
// tal cual a Cypress para poder ejecutar un spec aislado durante el desarrollo.
const EXTRAS_CYPRESS = ARGUMENTOS.filter((arg) => arg !== '--open').join(' ')
const ESPERA_MAXIMA_MS = 30_000
const INTERVALO_MS = 500
const ES_WINDOWS = process.platform === 'win32'

// Cobertura E2E limpia en cada corrida: nada de datos de una corrida anterior.
rmSync('.nyc_output', { recursive: true, force: true })
rmSync('coverage-e2e', { recursive: true, force: true })

const servidor = spawn('npm run dev:e2e', {
  stdio: 'inherit',
  shell: true,
  // En POSIX, detached crea un grupo de procesos propio para que
  // process.kill(-pid) alcance también a Vite; en Windows se usa taskkill /T.
  detached: !ES_WINDOWS,
})

let servidorTerminado = false
servidor.on('exit', () => {
  servidorTerminado = true
})

function detenerServidor() {
  if (!servidor.pid || servidorTerminado) return

  if (ES_WINDOWS) {
    // /T mata el árbol completo (cmd → npm → vite); /F evita el prompt.
    spawnSync('taskkill', ['/pid', String(servidor.pid), '/T', '/F'], {
      stdio: 'ignore',
    })
    return
  }

  try {
    process.kill(-servidor.pid, 'SIGTERM')
  } catch {
    servidor.kill('SIGTERM')
  }
}

async function esperarServidor() {
  const limite = Date.now() + ESPERA_MAXIMA_MS

  while (Date.now() < limite) {
    if (servidorTerminado) {
      throw new Error(
        'El dev server terminó antes de responder (¿puerto 5173 ocupado?).',
      )
    }

    try {
      const respuesta = await fetch(URL_SERVIDOR)
      if (respuesta.ok) return
    } catch {
      // El server todavía no acepta conexiones: se reintenta.
    }

    await new Promise((listo) => setTimeout(listo, INTERVALO_MS))
  }

  throw new Error(`El dev server no respondió en ${URL_SERVIDOR} a los 30 s.`)
}

try {
  await esperarServidor()

  const comando = `npx cypress ${ABIERTO ? 'open' : 'run'}${EXTRAS_CYPRESS ? ` ${EXTRAS_CYPRESS}` : ''}`
  const cypress = spawnSync(comando, {
    stdio: 'inherit',
    shell: true,
  })

  process.exitCode = cypress.status ?? 1
} catch (error) {
  console.error(`\n[e2e] ${error.message}`)
  process.exitCode = 1
} finally {
  detenerServidor()
}
