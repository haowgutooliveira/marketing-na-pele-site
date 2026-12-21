// Componentes do kit criados para a nova Home (spec docs/specs/home-nova-ui.md, CF-K1 a CF-K3).
import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { h } from 'vue'
import axe from 'axe-core'
import AgendaComparativa from '../AgendaComparativa.vue'
import CardsCaminho from '../CardsCaminho.vue'
import ModuloStage from '../ModuloStage.vue'

const montar = (C, opcoes) => mount(C, { attachTo: document.body, ...opcoes })
const semViolacoes = async (w) => {
  const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
  expect(r.violations.map((v) => v.id)).toEqual([])
}

afterEach(() => {
  document.body.innerHTML = ''
})

const ESTADOS = [
  {
    rotulo: 'Hoje',
    titulo: 'Semana cheia, semana vazia.',
    texto: 'Não dá para planejar.',
    semanas: [
      [1, 0],
      [0, 0],
    ],
  },
  {
    rotulo: 'Depois',
    titulo: 'Mesmo ritmo.',
    texto: 'Dá para planejar.',
    semanas: [
      [1, 1],
      [1, 0],
    ],
  },
]
const marcadas = (w) => w.findAll('.agenda-comp__dia--marcado').length

describe('AgendaComparativa (CF-K1)', () => {
  const props = { titulo: 'Sua agenda do mês', estados: ESTADOS, dias: ['Seg', 'Ter'], nota: 'Ilustração' }

  it('começa no 1º estado: botão pressionado, legenda e dias marcados', () => {
    const w = montar(AgendaComparativa, { props })
    const botoes = w.findAll('button')
    expect(botoes.map((b) => b.text())).toEqual(['Hoje', 'Depois'])
    expect(botoes.map((b) => b.attributes('aria-pressed'))).toEqual(['true', 'false'])
    expect(w.find('[role="status"]').text()).toContain('Semana cheia, semana vazia.')
    expect(marcadas(w)).toBe(1)
    expect(w.findAll('.agenda-comp__dia')).toHaveLength(4)
    expect(w.text()).toContain('Sua agenda do mês')
    expect(w.find('.agenda-comp__nota').text()).toBe('Ilustração')
  })
  it('clicar no 2º estado troca o botão pressionado, a legenda e os dias', async () => {
    const w = montar(AgendaComparativa, { props })
    await w.findAll('button')[1].trigger('click')
    expect(w.findAll('button').map((b) => b.attributes('aria-pressed'))).toEqual(['false', 'true'])
    expect(w.find('[role="status"]').text()).toContain('Mesmo ritmo.')
    expect(w.find('.agenda-comp').classes()).toContain('agenda-comp--estado-2')
    expect(marcadas(w)).toBe(3)
  })
  it('a grade é decorativa (aria-hidden) e o componente não tem violações', async () => {
    const w = montar(AgendaComparativa, { props })
    expect(w.find('.agenda-comp__grade').attributes('aria-hidden')).toBe('true')
    await semViolacoes(w)
  })
  it('sem estados não renderiza nada', () => {
    const w = montar(AgendaComparativa, { props: { titulo: 'X', estados: [] } })
    expect(w.find('.agenda-comp').exists()).toBe(false)
  })
})

const PASSOS = [
  { selo: 'Você começa aqui', meta: '01 · Gratuito', titulo: 'Primeiro', texto: 'A.', destaque: true },
  { meta: '02 · Pago', titulo: 'Segundo', texto: 'B.' },
  { meta: '03 · Projeto', titulo: 'Terceiro', texto: 'C.' },
]

describe('CardsCaminho (CF-K2)', () => {
  it('lista ordenada com um passo por item, selo só onde existe e destaque', () => {
    const w = montar(CardsCaminho, { props: { passos: PASSOS } })
    const lis = w.findAll('ol.cards-caminho > li')
    expect(lis).toHaveLength(3)
    expect(lis.map((l) => l.find('h3').text())).toEqual(['Primeiro', 'Segundo', 'Terceiro'])
    expect(w.findAll('.cards-caminho__selo').map((s) => s.text())).toEqual(['Você começa aqui'])
    expect(lis[0].classes()).toContain('cards-caminho__passo--destaque')
    expect(lis[1].classes()).not.toContain('cards-caminho__passo--destaque')
    expect(lis[1].find('.cards-caminho__meta').text()).toBe('02 · Pago')
  })
  it('o slot "acao" recebe o passo e o índice', () => {
    const w = montar(CardsCaminho, {
      props: { passos: PASSOS },
      slots: { acao: ({ passo, indice }) => h('a', { href: '#' }, `${indice}:${passo.titulo}`) },
    })
    expect(w.findAll('.cards-caminho__acao a').map((a) => a.text())).toEqual(['0:Primeiro', '1:Segundo', '2:Terceiro'])
  })
  it('sem slot "acao" não renderiza o bloco de ação e não tem violações', async () => {
    const w = montar(CardsCaminho, { props: { passos: PASSOS } })
    expect(w.find('.cards-caminho__acao').exists()).toBe(false)
    await semViolacoes(w)
  })
})

describe('ModuloStage com selos e lateral (CF-K3)', () => {
  const base = { titulo: 'Título', nivel: 1, imagem: { src: '/fotos/28.jpg', alt: 'Tatuador' } }

  it('renderiza os selos e a coluna lateral com o conteúdo do slot', () => {
    const w = montar(ModuloStage, {
      props: { ...base, selos: ['Um', 'Dois'] },
      slots: { default: () => h('div', { class: 'conteudo-lateral' }, 'Lateral') },
    })
    expect(w.findAll('.modulo-stage__selos li').map((l) => l.text())).toEqual(['Um', 'Dois'])
    expect(w.find('.modulo-stage__lateral .conteudo-lateral').text()).toBe('Lateral')
    expect(w.find('.modulo-stage').classes()).toContain('modulo-stage--com-lateral')
  })
  it('sem selos nem slot, o HTML não ganha nada (nem comentários)', () => {
    const w = montar(ModuloStage, { props: base })
    expect(w.find('.modulo-stage__selos').exists()).toBe(false)
    expect(w.find('.modulo-stage__lateral').exists()).toBe(false)
    expect(w.find('.modulo-stage').classes()).not.toContain('modulo-stage--com-lateral')
    expect(w.html()).not.toContain('selos')
    expect(w.html()).not.toContain('lateral')
  })
})
