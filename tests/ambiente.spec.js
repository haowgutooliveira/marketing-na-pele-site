import { describe, it, expect } from 'vitest'

// A suíte não pode depender do .env de quem roda: chaves de terceiros começam vazias nos testes.
describe('isolamento do ambiente de testes', () => {
  it('VITE_GOOGLE_MAPS_KEY começa vazia, mesmo com a chave no .env local', () => {
    expect(import.meta.env.VITE_GOOGLE_MAPS_KEY ?? '').toBe('')
  })
})
