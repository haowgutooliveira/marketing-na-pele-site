// Componentes do kit criados para a nova /metodo (spec docs/specs/metodo-nova-ui.md, CF-K1 a CF-K3).
import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createSSRApp, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import axe from 'axe-core'
import JornadaAbas from '../JornadaAbas.vue'
import PilhaCamadas from '../PilhaCamadas.vue'
import CardsEntrega from '../CardsEntrega.vue'

const montar = (C, props) => mount(C, { props, attachTo: document.body })
const semViolacoes = async (w) => {
  const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
  expect(r.violations.map((v) => v.id)).toEqual([])
}

afterEach(() => {
  document.body.innerHTML = ''
})

const ETAPAS = [
  { nome: 'Atrair', cliente: 'Encontra o seu trabalho.', agenda: 'Chegam mais contatos.' },
  { nome: 'Ativar', cliente: 'Decide antes do “oi”.', agenda: 'Mais conversa.' },
  { nome: 'Converter', cliente: 'Do orçamento ao sinal.', agenda: 'Mais horários marcados.' },
]
const props = { titulo: 'Etapas da jornada', etapas: ETAPAS }
const abas = (w) => w.findAll('[role="tab"]')
const painel = (w) => w.find('[role="tabpanel"]')

describe('JornadaAbas (CF-K1)', () => {
  it('no pré-render (servidor) mostra as etapas em lista, com o texto de cada uma e sem abas', async () => {
    const html = await renderToString(createSSRApp(JornadaAbas, props))
    expect(html).toContain('jornada-abas__lista')
    for (const e of ETAPAS) {
      expect(html).toContain(e.nome)
      expect(html).toContain(e.cliente)
      expect(html).toContain(e.agenda)
    }
    expect(html).not.toContain('role="tab"')
  })

  it('depois de montar: 1ª aba selecionada e só o painel dela, com os 2 blocos', async () => {
    const w = montar(JornadaAbas, props)
    await nextTick()
    expect(abas(w).map((a) => a.text())).toEqual(['01Atrair', '02Ativar', '03Converter'])
    expect(abas(w).map((a) => a.attributes('aria-selected'))).toEqual(['true', 'false', 'false'])
    expect(w.findAll('[role="tabpanel"]')).toHaveLength(1)
    expect(painel(w).text()).toContain('Para o seu cliente')
    expect(painel(w).text()).toContain('Encontra o seu trabalho.')
    expect(painel(w).text()).toContain('Na sua agenda')
    expect(painel(w).text()).toContain('Chegam mais contatos.')
  })

  it('clicar numa aba troca a seleção e o painel', async () => {
    const w = montar(JornadaAbas, props)
    await nextTick()
    await abas(w)[2].trigger('click')
    expect(abas(w).map((a) => a.attributes('aria-selected'))).toEqual(['false', 'false', 'true'])
    expect(painel(w).text()).toContain('Do orçamento ao sinal.')
    expect(painel(w).text()).toContain('Mais horários marcados.')
  })

  it('setas, Home e End trocam de etapa e movem o foco', async () => {
    const w = montar(JornadaAbas, props)
    await nextTick()
    await abas(w)[0].trigger('keydown', { key: 'ArrowRight' })
    expect(abas(w)[1].attributes('aria-selected')).toBe('true')
    expect(document.activeElement).toBe(abas(w)[1].element)
    await abas(w)[1].trigger('keydown', { key: 'End' })
    expect(abas(w)[2].attributes('aria-selected')).toBe('true')
    await abas(w)[2].trigger('keydown', { key: 'ArrowRight' })
    expect(abas(w)[0].attributes('aria-selected')).toBe('true')
    await abas(w)[0].trigger('keydown', { key: 'ArrowLeft' })
    expect(abas(w)[2].attributes('aria-selected')).toBe('true')
    await abas(w)[2].trigger('keydown', { key: 'Home' })
    expect(abas(w)[0].attributes('aria-selected')).toBe('true')
  })

  it('só a aba selecionada entra na ordem do Tab e as ligações ARIA fecham o par aba/painel', async () => {
    const w = montar(JornadaAbas, props)
    await nextTick()
    expect(abas(w).map((a) => a.attributes('tabindex'))).toEqual(['0', '-1', '-1'])
    const aba = abas(w)[0]
    expect(painel(w).attributes('id')).toBe(aba.attributes('aria-controls'))
    expect(painel(w).attributes('aria-labelledby')).toBe(aba.attributes('id'))
  })

  it('não tem violações de acessibilidade e sem etapas não renderiza nada', async () => {
    const w = montar(JornadaAbas, props)
    await nextTick()
    await semViolacoes(w)
    const vazio = montar(JornadaAbas, { titulo: 'X', etapas: [] })
    await nextTick()
    expect(vazio.find('.jornada-abas').exists()).toBe(false)
  })
})

const CAMADAS = [
  { numero: '01', titulo: 'Quem é o seu cliente ideal', texto: 'e o que faz ele escolher' },
  { numero: '02', titulo: 'Como o seu perfil fala com ele', texto: 'estilo e linguagem' },
  { numero: '03', titulo: 'A jornada até a agenda', texto: 'do olhar à recomendação', destaque: true },
]

describe('PilhaCamadas (CF-K2)', () => {
  it('lista ordenada com número, título e texto, e destaque só no marcado', () => {
    const w = montar(PilhaCamadas, { camadas: CAMADAS })
    const lis = w.findAll('ol.pilha-camadas > li')
    expect(lis).toHaveLength(3)
    expect(lis.map((l) => l.find('.pilha-camadas__titulo').text())).toEqual(CAMADAS.map((c) => c.titulo))
    expect(lis[0].find('.pilha-camadas__n').text()).toBe('01')
    expect(lis[1].find('.pilha-camadas__texto').text()).toBe('estilo e linguagem')
    expect(lis[2].classes()).toContain('pilha-camadas__item--destaque')
    expect(lis[0].classes()).not.toContain('pilha-camadas__item--destaque')
  })
  it('não tem violações de acessibilidade e sem camadas não renderiza nada', async () => {
    await semViolacoes(montar(PilhaCamadas, { camadas: CAMADAS }))
    expect(montar(PilhaCamadas, { camadas: [] }).find('.pilha-camadas').exists()).toBe(false)
  })
})

describe('CardsEntrega com numero e entrega opcionais (CF-K3)', () => {
  it('sem número não há .cards-entrega__n; com entrega aparece "Você recebe:"', () => {
    const w = montar(CardsEntrega, {
      itens: [
        { titulo: 'Sem número', texto: 'A.' },
        { numero: '02', titulo: 'Com tudo', texto: 'B.', entrega: 'o diagnóstico por escrito.' },
      ],
    })
    const itens = w.findAll('.cards-entrega__item')
    expect(itens[0].find('.cards-entrega__n').exists()).toBe(false)
    expect(itens[0].find('.cards-entrega__entrega').exists()).toBe(false)
    expect(itens[1].find('.cards-entrega__n').text()).toBe('02')
    expect(itens[1].find('.cards-entrega__entrega').text()).toBe('Você recebe: o diagnóstico por escrito.')
  })
  it('o HTML de quem só usa numero, titulo e texto não ganha nada (sem comentários)', () => {
    const w = montar(CardsEntrega, { itens: [{ numero: '01', titulo: 'T', texto: 'X' }] })
    expect(w.html()).not.toContain('<!--')
    expect(w.html()).not.toContain('cards-entrega__entrega')
  })
})
