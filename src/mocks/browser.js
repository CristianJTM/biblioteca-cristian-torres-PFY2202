import { setupWorker } from 'msw/browser'
import { handlers } from './handlers.js'

/** Worker del navegador: lo arranca main.jsx antes de montar React. */
export const worker = setupWorker(...handlers)
