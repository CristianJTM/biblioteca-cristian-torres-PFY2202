import { describe, expect, it } from 'vitest'
import { formatearFecha } from './fechas.js'

describe('lib/fechas.js — formato de fechas del contrato', () => {
  it('formatea fechas ISO como dd-mm-aaaa en es-CL', () => {
    expect(formatearFecha('2026-11-03')).toBe('03-11-2026')
    expect(formatearFecha('2026-12-01')).toBe('01-12-2026')
  })
})
