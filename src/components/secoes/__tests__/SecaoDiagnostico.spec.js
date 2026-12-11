import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoDiagnosticoTopo from '../SecaoDiagnosticoTopo.vue'
import SecaoComparar from '../SecaoComparar.vue'
import SecaoListaSimples from '../SecaoListaSimples.vue'
import SecaoTextoEscuro from '../SecaoTextoEscuro.vue'
import SecaoFaq from '../SecaoFaq.vue'
import SecaoCtaFinal from '../SecaoCtaFinal.vue'

let w
const montar = async (comp, props) => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: {} }] })
  w = mount(comp, { props, global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return w
}
afterEach(() => w?.unmount())

describe('SecaoDiagnosticoTopo (CF-16)', () => {
  const dados = {
    rotulo: 'Próximo passo',
    titulo: 'Diagnóstico de',
    destaque: 'Território',
    lead: 'Mostra o caminho.',
    cta: { texto: 'Começar pelo Raio-X', posicao: 'topo' },
    foto: { src: '/fotos/03.jpg', alt: 'Máquina em uso' },
  }
  it('H1 com o destaque em amarelo, rótulo, lead e foto do JSON', async () => {
    await montar(SecaoDiagnosticoTopo, dados)
    expect(w.find('h1').text()).toBe('Diagnóstico de Território')
    expect(w.find('h1 span').text()).toBe('Território')
    expect(w.find('.rotulo').text()).toBe('Próximo passo')
    expect(w.find('.lead').text()).toBe('Mostra o caminho.')
    expect(w.find('img').attributes('alt')).toBe('Máquina em uso')
  })
  it('CTA do topo vai ao Raio-X com o texto do JSON', async () => {
    await montar(SecaoDiagnosticoTopo, dados)
    expect(w.find('.acoes a[href="/raio-x"]').text()).toBe('Começar pelo Raio-X')
  })
})

describe('SecaoComparar (CF-16)', () => {
  const dados = {
    frase: 'Postar mais.',
    fraseDestaque: 'Descobrir primeiro.',
    colunas: [
      { rotulo: 'Raio-X', titulo: 'Onde está.', simbolo: '—', itens: ['A', 'B'] },
      { rotulo: 'Diagnóstico', titulo: 'O caminho.', simbolo: '→', itens: ['C'], destaque: true },
    ],
  }
  it('frase grande com a segunda parte em span', async () => {
    await montar(SecaoComparar, dados)
    expect(w.find('.frase-grande').text()).toBe('Postar mais. Descobrir primeiro.')
    expect(w.find('.frase-grande span').text()).toBe('Descobrir primeiro.')
  })
  it('uma coluna por item, com símbolo nos itens e destaque azul só onde pedido', async () => {
    await montar(SecaoComparar, dados)
    const cols = w.findAll('.comparar > div')
    expect(cols).toHaveLength(2)
    expect(cols[0].find('strong').text()).toBe('Onde está.')
    expect(cols[0].findAll('li').map((l) => l.text())).toEqual(['—A', '—B'])
    expect(cols[0].classes()).not.toContain('comparar--azul')
    expect(cols[1].classes()).toContain('comparar--azul')
    expect(cols[1].find('li span').text()).toBe('→')
  })
})

describe('SecaoListaSimples (CF-16)', () => {
  it('H2, lead e itens na ordem', async () => {
    await montar(SecaoListaSimples, { titulo: 'O que você recebe', lead: 'Para tatuadores.', itens: ['Um.', 'Dois.'] })
    expect(w.find('h2').text()).toBe('O que você recebe')
    expect(w.find('.lead').text()).toBe('Para tatuadores.')
    expect(w.findAll('ul.lista-simples li').map((l) => l.text())).toEqual(['Um.', 'Dois.'])
  })
})

describe('SecaoTextoEscuro (CF-16)', () => {
  it('seção escura com H2 e parágrafo', async () => {
    await montar(SecaoTextoEscuro, { titulo: 'Prazo e valor', texto: 'Em 10 dias úteis.' })
    expect(w.find('section').classes()).toContain('secao--escura')
    expect(w.find('h2').text()).toBe('Prazo e valor')
    expect(w.find('p.lead').text()).toBe('Em 10 dias úteis.')
  })
})

describe('SecaoFaq (CF-16)', () => {
  it('uma pergunta recolhível por item, com a resposta', async () => {
    await montar(SecaoFaq, {
      titulo: 'Perguntas frequentes',
      perguntas: [
        { pergunta: 'Custa?', resposta: 'Na devolutiva.' },
        { pergunta: 'Preciso do Raio-X?', resposta: 'Sim.' },
      ],
    })
    expect(w.find('h2').text()).toBe('Perguntas frequentes')
    const det = w.findAll('details')
    expect(det).toHaveLength(2)
    expect(det[1].find('summary').text()).toContain('Preciso do Raio-X?')
    expect(det[1].find('p').text()).toBe('Sim.')
  })
})

describe('SecaoCtaFinal (CF-16)', () => {
  const dados = {
    foto: '/fotos/18.jpg',
    titulo: 'O primeiro passo é o',
    destaque: 'Raio-X gratuito.',
    texto: 'Gratuito.',
    cta: { texto: 'Começar', posicao: 'fim' },
  }
  it('foto de fundo decorativa, H2 com destaque, texto e CTA', async () => {
    await montar(SecaoCtaFinal, dados)
    expect(w.find('img').attributes('alt')).toBe('')
    expect(w.find('h2').text()).toBe('O primeiro passo é o Raio-X gratuito.')
    expect(w.find('h2 span').text()).toBe('Raio-X gratuito.')
    expect(w.find('.container > p').text()).toBe('Gratuito.')
    expect(w.find('a[href="/raio-x"]').text()).toBe('Começar')
  })
  it('sem destaque, o H2 não tem span; sem texto no CTA, usa o padrão do botão', async () => {
    await montar(SecaoCtaFinal, { ...dados, destaque: undefined, cta: { posicao: 'fim' } })
    expect(w.find('h2 span').exists()).toBe(false)
    expect(w.find('a[href="/raio-x"]').text().length).toBeGreaterThan(0)
  })
})
