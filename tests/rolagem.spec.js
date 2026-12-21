// Rolagem do roteador: links de âncora descontam a barra fixa do topo (spec docs/specs/menu-mobile-hamburguer.md, CF-07).
import { describe, it, expect, afterEach } from 'vitest'
import { comportamentoRolagem, ehListaDoBlog } from '../src/lib/rolagem.js'

afterEach(() => {
  document.body.innerHTML = ''
})
const barra = (altura) => {
  document.body.innerHTML = '<header class="cab"></header>'
  Object.defineProperty(document.querySelector('.cab'), 'offsetHeight', { value: altura })
}

describe('comportamentoRolagem (CF-07)', () => {
  it('com âncora: rola suave até o elemento, deixando a barra fixa e mais 16px livres acima (no vue-router, `top` positivo sobe o alvo)', () => {
    barra(65)
    expect(comportamentoRolagem({ hash: '#form-raiox' }, {}, null)).toEqual({
      el: '#form-raiox',
      behavior: 'smooth',
      top: 81,
    })
  })
  it('sem a barra na página (404, testes), não desconta nada além dos 16px', () => {
    expect(comportamentoRolagem({ hash: '#x' }, {}, null).top).toBe(16)
  })
  it('sem âncora: volta ao topo', () => {
    expect(comportamentoRolagem({ hash: '' }, {}, null)).toEqual({ top: 0 })
  })
  it('voltar/avançar no histórico: usa a posição salva', () => {
    const salva = { left: 0, top: 1200 }
    expect(comportamentoRolagem({ hash: '#x' }, {}, salva)).toBe(salva)
  })
  it('CF-08: filtrar o blog por tema (/blog <-> /blog/pilar/x) mantém a posição da página', () => {
    expect(comportamentoRolagem({ path: '/blog/pilar/agenda', hash: '' }, { path: '/blog' }, null)).toBe(false)
    expect(comportamentoRolagem({ path: '/blog', hash: '' }, { path: '/blog/pilar/agenda' }, null)).toBe(false)
    expect(comportamentoRolagem({ path: '/blog', hash: '' }, { path: '/blog/pilar/agenda' }, null)).toBe(false)
  })
  it('CF-08: sair da lista (para um artigo, ou vindo de fora) continua indo ao topo', () => {
    expect(comportamentoRolagem({ path: '/blog/agenda-cheia', hash: '' }, { path: '/blog' }, null)).toEqual({ top: 0 })
    expect(comportamentoRolagem({ path: '/blog', hash: '' }, { path: '/' }, null)).toEqual({ top: 0 })
  })
  it('ehListaDoBlog reconhece só /blog e /blog/pilar/*', () => {
    expect(['/blog', '/blog/pilar/agenda'].every(ehListaDoBlog)).toBe(true)
    expect(['/blog/agenda-cheia', '/', '/blogger', undefined].some(ehListaDoBlog)).toBe(false)
  })
})
