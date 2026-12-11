import { describe, it, expect } from 'vitest'
import { artigos, artigoPorSlug, origemValida } from '../src/content/index.js'
import { PILARES } from '../src/data/pilares.js'

describe('conteúdo do blog (CF-12)', () => {
  it('carrega os 7 artigos publicados', () => {
    expect(artigos).toHaveLength(7)
  })
  it('todos têm título, resumo, pilar válido, data e slug', () => {
    for (const a of artigos) {
      expect(a.titulo && a.resumo && a.data && a.slug).toBeTruthy()
      expect(PILARES.map((p) => p.slug)).toContain(a.pilar)
      expect(a.minutos).toBeGreaterThanOrEqual(5)
    }
  })
  it('têm índice e FAQ para marcação de busca', () => {
    for (const a of artigos) {
      expect(a.toc.length).toBeGreaterThanOrEqual(4)
      expect(a.faq.length).toBeGreaterThanOrEqual(3)
      expect(a.faq.every((f) => f.pergunta && f.resposta)).toBe(true)
    }
  })
  it('slugs são únicos e artigoPorSlug encontra', () => {
    expect(new Set(artigos.map((a) => a.slug)).size).toBe(7)
    expect(artigoPorSlug('agenda-cheia-tatuador').titulo).toMatch(/Agenda cheia/)
    expect(artigoPorSlug('nao-existe')).toBeUndefined()
  })
  it('origemValida só aceita slug de artigo existente (CI-06)', () => {
    expect(origemValida('agenda-cheia-tatuador')).toBe('agenda-cheia-tatuador')
    expect(origemValida('<script>')).toBe('')
    expect(origemValida(undefined)).toBe('')
  })
})
