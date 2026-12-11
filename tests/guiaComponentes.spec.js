// /guia-de-componentes mostra os componentes novos do kit (CF-19), cada um renderizado de verdade.
import { describe, it, expect, beforeEach } from 'vitest'
import { abrir } from './helpers.js'

beforeEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
})

describe('Guia de componentes — módulos do template (CF-19)', () => {
  const NOVOS = {
    BaseImagem: 'picture',
    ModuloStage: '.modulo-stage',
    ModuloTextoImagem: '.modulo-texto-imagem',
    ModuloTextoCompleto: '.modulo-texto',
    ModuloImagem: '.modulo-imagem figure',
  }
  it('tem uma seção com título para cada componente novo e o exemplo renderizado', async () => {
    const w = await abrir('/guia-de-componentes')
    const titulos = w.findAll('main h2').map((h) => h.text())
    for (const [nome, seletor] of Object.entries(NOVOS)) {
      expect(titulos, nome).toContain(nome)
      expect(w.find(`main ${seletor}`).exists(), seletor).toBe(true)
    }
  })
  it('continua com um só H1 (os exemplos de Stage usam H2)', async () => {
    const w = await abrir('/guia-de-componentes')
    expect(w.findAll('main h1')).toHaveLength(1)
  })
})
