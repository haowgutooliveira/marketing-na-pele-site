// Componentes do kit criados para a nova LP /raio-x (spec docs/specs/raio-x-nova-ui.md, CF-K1 a CF-K6).
import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import axe from 'axe-core'
import ProgressoEtapas from '../ProgressoEtapas.vue'
import CelularRaioX from '../CelularRaioX.vue'
import CardsDor from '../CardsDor.vue'
import CardsEntrega from '../CardsEntrega.vue'
import ListaFiltro from '../ListaFiltro.vue'
import PassosNumerados from '../PassosNumerados.vue'

const montar = (C, props) => mount(C, { props, attachTo: document.body })
const semViolacoes = async (w) => {
  const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
  expect(r.violations.map((v) => v.id)).toEqual([])
}
const FOTOS = Array.from({ length: 9 }, (_, i) => `/fotos/${String(i + 1).padStart(2, '0')}.jpg`)

afterEach(() => {
  document.body.innerHTML = ''
})

describe('ProgressoEtapas (CF-K1)', () => {
  it('mostra "Etapa X de N", o nome e os valores ARIA', () => {
    const w = montar(ProgressoEtapas, { atual: 2, total: 3, nome: 'Seu mercado' })
    expect(w.text()).toContain('Etapa 2 de 3')
    expect(w.text()).toContain('Seu mercado')
    const barra = w.find('[role="progressbar"]')
    expect(barra.attributes('aria-valuenow')).toBe('2')
    expect(barra.attributes('aria-valuemin')).toBe('1')
    expect(barra.attributes('aria-valuemax')).toBe('3')
  })
  it('limita o passo atual ao intervalo 1..total', () => {
    expect(montar(ProgressoEtapas, { atual: 0, total: 3 }).text()).toContain('Etapa 1 de 3')
    expect(montar(ProgressoEtapas, { atual: 9, total: 3 }).text()).toContain('Etapa 3 de 3')
  })
  it('não tem violações de acessibilidade', async () => {
    await semViolacoes(montar(ProgressoEtapas, { atual: 1, total: 3, nome: 'Seu perfil' }))
  })
})

describe('CelularRaioX (CF-K2)', () => {
  it('mostra as fotos da grade como decorativas e o @', () => {
    const w = montar(CelularRaioX, { fotos: FOTOS, avatar: FOTOS[0], handle: '@seu.perfil' })
    expect(w.findAll('.celular-rx__grade img')).toHaveLength(9)
    for (const img of w.findAll('img')) expect(img.attributes('alt')).toBe('')
    expect(w.text()).toContain('@seu.perfil')
  })
  it('desenha N marcadores de achado, sem texto de achado (sem Raio-X de exemplo)', () => {
    const w = montar(CelularRaioX, { fotos: FOTOS, achados: 3 })
    const pinos = w.findAll('.celular-rx__achado')
    expect(pinos).toHaveLength(3)
    expect(pinos[0].find('.celular-rx__tag').text()).toBe('Achado 01')
    expect(pinos[2].find('.celular-rx__pino').text()).toBe('3')
  })
  it('o celular é decorativo (aria-hidden); a legenda continua legível', () => {
    const w = montar(CelularRaioX, { fotos: FOTOS, legenda: 'O seu perfil, do jeito que o cliente vê' })
    expect(w.find('.celular-rx__aparelho').attributes('aria-hidden')).toBe('true')
    const leg = w.find('.celular-rx__legenda')
    expect(leg.text()).toBe('O seu perfil, do jeito que o cliente vê')
    expect(leg.attributes('aria-hidden')).toBeUndefined()
  })
  it('sem fotos não quebra (grade vazia)', () => {
    const w = montar(CelularRaioX, {})
    expect(w.findAll('.celular-rx__grade img')).toHaveLength(0)
  })
})

describe('CardsDor (CF-K3)', () => {
  const FRASES = [
    { frase: '“Dependo só de indicação.”', src: '/fotos/dor/taylen-hippoly.jpg', pos: '50% 20%' },
    { frase: '“Cliente me pediu desconto de novo.”', src: '/fotos/dor/miguel-rodrigu.jpg' },
  ]
  it('um card por frase, com a frase no figcaption e foto decorativa', () => {
    const w = montar(CardsDor, { frases: FRASES })
    const cards = w.findAll('figure')
    expect(cards).toHaveLength(2)
    expect(cards[0].find('figcaption').text()).toBe('“Dependo só de indicação.”')
    expect(cards[0].find('img').attributes('alt')).toBe('')
  })
  it('lista vazia não renderiza a grade', () => {
    expect(montar(CardsDor, { frases: [] }).find('.cards-dor').exists()).toBe(false)
  })
})

describe('CardsEntrega (CF-K4)', () => {
  const ITENS = [
    { numero: '01', titulo: 'O que o seu perfil comunica hoje', texto: 'Em linguagem simples.' },
    { numero: '+20', titulo: 'Minutos de conversa', texto: 'Por WhatsApp ou vídeo.', destaque: true },
  ]
  it('mostra número, título (h3) e texto de cada item', () => {
    const w = montar(CardsEntrega, { itens: ITENS })
    const cards = w.findAll('article')
    expect(cards).toHaveLength(2)
    expect(cards[0].find('.cards-entrega__n').text()).toBe('01')
    expect(cards[0].find('h3').text()).toBe('O que o seu perfil comunica hoje')
    expect(cards[0].text()).toContain('Em linguagem simples.')
  })
  it('destaque muda a classe do card', () => {
    const cards = montar(CardsEntrega, { itens: ITENS }).findAll('article')
    expect(cards[1].classes()).toContain('cards-entrega__item--destaque')
    expect(cards[0].classes()).not.toContain('cards-entrega__item--destaque')
  })
})

describe('ListaFiltro (CF-K5)', () => {
  it('mostra o título e os itens; variante padrão é "sim"', () => {
    const w = montar(ListaFiltro, { titulo: 'É para você se', itens: ['Já tem demanda.', 'Quer ser escolhido.'] })
    expect(w.find('.lista-filtro__titulo').text()).toBe('É para você se')
    expect(w.findAll('li')).toHaveLength(2)
    expect(w.classes()).toContain('lista-filtro--sim')
  })
  it('variante "nao" aplica a classe de negação', () => {
    const w = montar(ListaFiltro, { titulo: 'Não é para você se', itens: ['a'], variante: 'nao' })
    expect(w.classes()).toContain('lista-filtro--nao')
  })
})

describe('PassosNumerados com rótulo (CF-K6)', () => {
  it('mostra o rótulo quando o item tem um', () => {
    const w = montar(PassosNumerados, { itens: [{ titulo: 'Você preenche', texto: 'Seu @.', rotulo: '3 minutos' }] })
    expect(w.find('.passo__rotulo').text()).toBe('3 minutos')
  })
  it('sem rótulo, o HTML é o de sempre', () => {
    const w = montar(PassosNumerados, { itens: [{ titulo: 'Diagnóstico', texto: 'Olhamos seus dados.' }] })
    expect(w.find('.passo__rotulo').exists()).toBe(false)
    expect(w.html()).toBe(
      '<ol class="passos-num">\n  <li><span class="passo__n" aria-hidden="true">01</span>\n    <div><strong>Diagnóstico</strong><span>Olhamos seus dados.</span></div>\n  </li>\n</ol>',
    )
  })
})
