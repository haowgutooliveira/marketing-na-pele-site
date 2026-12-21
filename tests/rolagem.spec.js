// Rolagem do roteador: links de âncora descontam a barra fixa do topo (spec docs/specs/menu-mobile-hamburguer.md, CF-07).
import { describe, it, expect, afterEach } from 'vitest'
import { comportamentoRolagem } from '../src/lib/rolagem.js'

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
})
