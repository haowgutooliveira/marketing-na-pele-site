import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoComparar from '../SecaoComparar.vue'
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

describe('SecaoTextoEscuro (CF-16)', () => {
  it('seção escura com H2 e parágrafo', async () => {
    await montar(SecaoTextoEscuro, { titulo: 'Prazo e valor', texto: 'Em 10 dias úteis.' })
    expect(w.find('section').classes()).toContain('secao--escura')
    expect(w.find('h2').text()).toBe('Prazo e valor')
    expect(w.find('p.lead').text()).toBe('Em 10 dias úteis.')
  })
  it('sem cta não renderiza botão (o Diagnóstico não muda)', async () => {
    await montar(SecaoTextoEscuro, { titulo: 'Prazo e valor', texto: 'Em 10 dias úteis.' })
    expect(w.find('a').exists()).toBe(false)
    expect(w.find('.acoes').exists()).toBe(false)
  })
  it('com cta mostra o botão do Raio-X e rastreia a posição (Fase 2, F2-CF-01)', async () => {
    window.dataLayer = []
    await montar(SecaoTextoEscuro, {
      titulo: 'T',
      texto: 'X',
      cta: { texto: 'Ver para quem o meu perfil fala', posicao: 'causa' },
    })
    const a = w.find('.acoes a')
    expect(a.text()).toBe('Ver para quem o meu perfil fala')
    expect(a.attributes('href')).toBe('/raio-x')
    await a.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'causa', origem: '' })
  })
  it('cta sem texto usa o texto padrão do CtaButton', async () => {
    await montar(SecaoTextoEscuro, { titulo: 'T', texto: 'X', cta: { posicao: 'causa' } })
    expect(w.find('.acoes a').text()).toBe('Pedir meu Raio-X do Posicionamento')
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
