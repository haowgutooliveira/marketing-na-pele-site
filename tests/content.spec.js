import { describe, it, expect } from 'vitest'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { artigos, artigoPorSlug, origemValida } from '../src/content/index.js'
import { PILARES } from '../src/data/pilares.js'

describe('conteúdo do blog (CF-12)', () => {
  it('carrega os 9 artigos publicados', () => {
    expect(artigos).toHaveLength(9)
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
  it('toda imagem usada no texto dos artigos existe em public/ (sem capa ou infográfico quebrado)', async () => {
    const brutos = import.meta.glob('../src/content/blog/*.md', { query: '?raw', import: 'default', eager: true })
    const faltando = []
    for (const [arq, raw] of Object.entries(brutos)) {
      for (const m of raw.matchAll(/!\[[^\]]*\]\((\/[^\s)]+)/g)) {
        if (!existsSync(resolve(import.meta.dirname, '../public', `.${m[1]}`))) faltando.push(`${arq}: ${m[1]}`)
      }
    }
    expect(faltando).toEqual([])
  })
  it('slugs são únicos e artigoPorSlug encontra', () => {
    expect(new Set(artigos.map((a) => a.slug)).size).toBe(9)
    expect(artigoPorSlug('agenda-cheia-tatuador').titulo).toMatch(/Agenda cheia/)
    expect(artigoPorSlug('nao-existe')).toBeUndefined()
  })
  it('origemValida só aceita slug de artigo existente (CI-06)', () => {
    expect(origemValida('agenda-cheia-tatuador')).toBe('agenda-cheia-tatuador')
    expect(origemValida('<script>')).toBe('')
    expect(origemValida(undefined)).toBe('')
  })
})
