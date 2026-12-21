// Componentes do kit criados para a nova /diagnostico (spec docs/specs/diagnostico-nova-ui.md, CF-K1 a CF-K4).
import { describe, it, expect, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createSSRApp, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import axe from 'axe-core'
import DocumentoPlano from '../DocumentoPlano.vue'
import DuvidasEscolha from '../DuvidasEscolha.vue'
import LinhaPassos from '../LinhaPassos.vue'
import SecaoCtaFinal from '../../secoes/SecaoCtaFinal.vue'

const montar = (C, props) => mount(C, { props, attachTo: document.body })
const semViolacoes = async (w) => {
  const r = await axe.run(w.element, { rules: { region: { enabled: false } } })
  expect(r.violations.map((v) => v.id)).toEqual([])
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('DocumentoPlano (CF-K1)', () => {
  const props = {
    selo: 'Entrega em 10 dias úteis',
    para: 'Preparado para: o seu estúdio',
    titulo: 'Diagnóstico de Território',
    itens: [
      { numero: '01', texto: 'Quem é o seu cliente ideal' },
      { numero: '02', texto: 'O que faz ele escolher você' },
    ],
  }
  it('mostra título, selo, "preparado para" e o sumário com um item por entrada', () => {
    const w = montar(DocumentoPlano, props)
    expect(w.text()).toContain('Diagnóstico de Território')
    expect(w.text()).toContain('Entrega em 10 dias úteis')
    expect(w.text()).toContain('Preparado para: o seu estúdio')
    expect(w.text()).toContain('Sumário')
    const itens = w.findAll('ol li')
    expect(itens).toHaveLength(2)
    expect(itens[0].text()).toContain('01')
    expect(itens[0].text()).toContain('Quem é o seu cliente ideal')
  })
  it('não mostra número de página e as folhas de trás são decorativas', () => {
    const w = montar(DocumentoPlano, props)
    expect(w.text()).not.toMatch(/p\.\s?\d/)
    expect(w.findAll('[aria-hidden="true"]').length).toBeGreaterThanOrEqual(2)
  })
  it('sem violações de acessibilidade', async () => {
    await semViolacoes(montar(DocumentoPlano, props))
  })
  it('sem itens não renderiza a lista', () => {
    expect(
      montar(DocumentoPlano, { ...props, itens: [] })
        .find('ol')
        .exists(),
    ).toBe(false)
  })
})

describe('DuvidasEscolha (CF-K2)', () => {
  const DUVIDAS = [
    { texto: 'Não sei o que postar.', secao: 'Plano de conteúdo', resposta: 'Você sai com um plano.' },
    { texto: 'Só querem o preço.', secao: 'Quem é o seu cliente', resposta: 'Fica claro quem paga.' },
    {
      texto: 'Pedem orçamento e somem.',
      secao: 'O que pesa na decisão',
      resposta: 'Você entende o que pesa.',
    },
  ]
  const props = { titulo: 'Dúvidas', duvidas: DUVIDAS }
  const botoes = (w) => w.findAll('button')

  it('no pré-render (servidor) lista as dúvidas com a resposta e sem botões', async () => {
    const html = await renderToString(createSSRApp(DuvidasEscolha, props))
    for (const d of DUVIDAS) {
      expect(html).toContain(d.texto)
      expect(html).toContain(d.resposta)
      expect(html).toContain(d.secao)
    }
    expect(html).not.toContain('<button')
  })
  it('depois de montar a 1ª dúvida vem selecionada e o painel mostra a resposta dela', async () => {
    const w = montar(DuvidasEscolha, props)
    await nextTick()
    expect(botoes(w)).toHaveLength(3)
    expect(botoes(w)[0].attributes('aria-pressed')).toBe('true')
    expect(botoes(w)[1].attributes('aria-pressed')).toBe('false')
    const painel = w.find('[role="status"]')
    expect(painel.text()).toContain('A resposta está em')
    expect(painel.text()).toContain('01')
    expect(painel.text()).toContain('Plano de conteúdo')
    expect(painel.text()).toContain('Você sai com um plano.')
  })
  it('clicar em outra dúvida troca a seleção e o painel', async () => {
    const w = montar(DuvidasEscolha, props)
    await nextTick()
    await botoes(w)[2].trigger('click')
    expect(botoes(w)[2].attributes('aria-pressed')).toBe('true')
    expect(botoes(w)[0].attributes('aria-pressed')).toBe('false')
    const painel = w.find('[role="status"]')
    expect(painel.text()).toContain('03')
    expect(botoes(w).map((b) => b.find('.duvidas-escolha__ordem').text())).toEqual(['01', '02', '03'])
    expect(painel.text()).toContain('Você entende o que pesa.')
    expect(painel.text()).not.toContain('Você sai com um plano.')
  })
  it('a trilha tem um segmento por dúvida e marca a atual', async () => {
    const w = montar(DuvidasEscolha, props)
    await nextTick()
    const segs = () => w.findAll('.duvidas-escolha__trilha i')
    expect(segs()).toHaveLength(3)
    expect(segs().filter((s) => s.classes('duvidas-escolha__trilha--ativa'))).toHaveLength(1)
    await botoes(w)[1].trigger('click')
    expect(segs()[1].classes()).toContain('duvidas-escolha__trilha--ativa')
  })
  it('sem dúvidas não renderiza nada; com dúvidas não há violações axe', async () => {
    expect(montar(DuvidasEscolha, { titulo: 'x', duvidas: [] }).html()).toBe('<!--v-if-->')
    const w = montar(DuvidasEscolha, props)
    await nextTick()
    await semViolacoes(w)
  })
})

describe('LinhaPassos (CF-K3)', () => {
  const PASSOS = [
    { rotulo: 'Gratuito', titulo: 'Raio-X', texto: 'Três achados.' },
    { rotulo: 'Pago', titulo: 'Diagnóstico', texto: 'O plano.', aqui: true },
    { rotulo: 'Você decide', titulo: 'Devolutiva', texto: 'Cada ponto.' },
  ]
  it('ol com um item por passo, com número, rótulo, título e texto', () => {
    const w = montar(LinhaPassos, { passos: PASSOS })
    const itens = w.findAll('ol > li')
    expect(itens).toHaveLength(3)
    expect(itens[0].text()).toContain('1')
    expect(itens[0].text()).toContain('Gratuito')
    expect(itens[0].text()).toContain('Raio-X')
    expect(itens[0].text()).toContain('Três achados.')
  })
  it('o passo "aqui" ganha o selo "Você está aqui"; os outros não', () => {
    const w = montar(LinhaPassos, { passos: PASSOS })
    const itens = w.findAll('ol > li')
    expect(itens[1].text()).toContain('Você está aqui')
    expect(itens[1].classes()).toContain('linha-passos__item--aqui')
    expect(itens[0].text()).not.toContain('Você está aqui')
    expect(w.text().match(/Você está aqui/g)).toHaveLength(1)
  })
  it('sem passo "aqui" não há selo e o HTML não traz comentário v-if', () => {
    const w = montar(LinhaPassos, { passos: PASSOS.map(({ aqui, ...p }) => p) }) // eslint-disable-line no-unused-vars
    expect(w.text()).not.toContain('Você está aqui')
    expect(w.html()).not.toContain('<!--v-if-->')
  })
  it('sem passos não renderiza a lista; sem violações axe', async () => {
    expect(montar(LinhaPassos, { passos: [] }).find('ol').exists()).toBe(false)
    await semViolacoes(montar(LinhaPassos, { passos: PASSOS }))
  })
})

describe('SecaoCtaFinal com rótulo (CF-K4)', () => {
  const base = { foto: '/fotos/18.jpg', titulo: 'Título', texto: 'Texto.', cta: { posicao: 'fim' } }
  it('com rotulo mostra o rótulo antes do título', () => {
    const w = montar(SecaoCtaFinal, { ...base, rotulo: 'Passo 1 de 4' })
    expect(w.find('.rotulo').text()).toBe('Passo 1 de 4')
  })
  it('sem rotulo não há rótulo (o HTML das outras páginas segue nos goldens)', () => {
    const w = montar(SecaoCtaFinal, base)
    expect(w.find('.rotulo').exists()).toBe(false)
  })
})
