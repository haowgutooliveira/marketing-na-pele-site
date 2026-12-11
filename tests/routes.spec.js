import { describe, it, expect } from 'vitest'
import { routes } from '../src/router/routes.js'

const caminhos = routes.map((r) => r.path)

describe('rotas do site', () => {
  it.each([
    '/',
    '/raio-x',
    '/obrigado',
    '/diagnostico',
    '/metodo',
    '/blog',
    '/blog/pilar/:pilar',
    '/blog/:slug',
    '/privacidade',
    '/guia-de-componentes',
    '/404',
  ])('tem a rota %s', (p) => expect(caminhos).toContain(p))

  it('não tem mais a rota /sobre', () => expect(caminhos).not.toContain('/sobre'))

  it('a rota coringa vem por último (404 para o que não existe)', () => {
    expect(caminhos[caminhos.length - 1]).toBe('/:pathMatch(.*)*')
  })

  it('/obrigado, /guia-de-componentes e /404 ficam fora do Google (noindex)', () => {
    for (const p of ['/obrigado', '/guia-de-componentes', '/404']) {
      expect(routes.find((r) => r.path === p).meta.noindex).toBe(true)
    }
  })

  it('a landing /raio-x usa cabeçalho reduzido (semMenu)', () => {
    expect(routes.find((r) => r.path === '/raio-x').meta.semMenu).toBe(true)
  })

  it('/blog/pilar/:pilar vem antes de /blog/:slug', () => {
    expect(caminhos.indexOf('/blog/pilar/:pilar')).toBeLessThan(caminhos.indexOf('/blog/:slug'))
  })
  it('o sitemap do build não lista /sobre', async () => {
    const { readFileSync } = await import('node:fs')
    expect(readFileSync('vite.config.js', 'utf8')).not.toMatch(/'\/sobre'/)
  })
})
