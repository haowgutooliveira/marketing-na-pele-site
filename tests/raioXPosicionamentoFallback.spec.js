// CI-02 e CI-03 do Raio-X do Posicionamento: artigo de pilar sem copy própria e com menos de 3 h2.
// O conteúdo real não tem esse caso, então o content/index.js é trocado por um artigo de teste.
import { describe, it, expect, beforeEach, vi } from 'vitest'

vi.mock('../src/content/index.js', () => {
  const artigo = {
    slug: 'estudio-teste',
    titulo: 'Artigo de estúdio',
    resumo: 'Resumo do artigo de estúdio.',
    pilar: 'estudios-e-piercers',
    data: '2026-12-01',
    minutos: 3,
    html: '<p>Intro.</p><h2 id="um">Um</h2><p>Texto.</p><h2 id="dois">Dois</h2><p>Mais.</p>',
    toc: [
      { id: 'um', texto: 'Um' },
      { id: 'dois', texto: 'Dois' },
    ],
    faq: [],
  }
  return {
    artigos: [artigo],
    artigoPorSlug: (s) => (s === artigo.slug ? artigo : undefined),
    origemValida: (de) => (de === artigo.slug ? de : ''),
  }
})

import { abrir } from './helpers.js'

beforeEach(() => {
  document.body.innerHTML = ''
  document.head.innerHTML = ''
  window.dataLayer = []
})

describe('artigo de pilar sem copy e com menos de 3 h2', () => {
  it('CI-03: sem banner do meio, mas com a linha do topo e o banner do fim', async () => {
    const w = await abrir('/blog/estudio-teste')
    expect(w.find('[data-teste="cta-meio"]').exists()).toBe(false)
    expect(w.find('[data-teste="cta-topo"]').exists()).toBe(true)
    expect(w.find('[data-teste="cta-fim"]').exists()).toBe(true)
  })
  it('CI-02: usa o botão de fallback, sem "undefined" na tela', async () => {
    const w = await abrir('/blog/estudio-teste')
    expect(w.find('[data-teste="cta-fim"] a').text()).toBe('Pedir meu Raio-X do Posicionamento')
    expect(w.find('[data-teste="cta-fim"] a').attributes('href')).toBe('/raio-x?de=estudio-teste')
    expect(w.text()).not.toContain('undefined')
  })
})
