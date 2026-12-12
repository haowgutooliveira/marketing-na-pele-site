import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoMural from '../SecaoMural.vue'
import SecaoArtigosDestaque from '../SecaoArtigosDestaque.vue'
import { artigos } from '../../../content/index.js'

let w
const montar = async (comp, props) => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: {} }] })
  w = mount(comp, { props, global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return w
}
afterEach(() => w?.unmount())

describe('SecaoMural (CF-18)', () => {
  const frases = [
    { frase: '"Dependo só de indicação."', src: '/fotos/dor/taylen-hippoly.jpg', pos: '50% 20%' },
    { frase: '"Agenda vazia."', src: '/fotos/dor/pavel-danilyuk.jpg', pos: '60% 50%' },
  ]
  it('H2 com destaque em azul, lead e o mural com as frases do JSON', async () => {
    await montar(SecaoMural, { titulo: 'Você já pensou', destaque: 'isso?', lead: 'Se alguma frase é sua.', frases })
    expect(w.find('h2').text()).toBe('Você já pensou isso?')
    expect(w.find('h2 span').text()).toBe('isso?')
    expect(w.find('.lead').text()).toBe('Se alguma frase é sua.')
    expect(w.findAll('.mural__frase')).toHaveLength(2)
  })
  it('a seção tem o gancho .secao-mural que centraliza título e lead', async () => {
    await montar(SecaoMural, { titulo: 'Você já pensou', destaque: 'isso?', lead: 'Lead.', frases })
    expect(w.find('section').classes()).toContain('secao-mural')
  })
})

describe('SecaoArtigosDestaque (CF-18)', () => {
  it('mostra os N artigos mais recentes, título e link para o blog', async () => {
    await montar(SecaoArtigosDestaque, {
      titulo: 'Para começar a entender',
      link: { texto: 'Ver todos os artigos →', para: '/blog' },
      quantidade: 3,
    })
    expect(w.find('h2').text()).toBe('Para começar a entender')
    expect(w.find('.cab-secao a').attributes('href')).toBe('/blog')
    const cards = w.findAll('.card-artigo')
    expect(cards).toHaveLength(3)
    expect(cards[0].text()).toContain(artigos[0].titulo)
  })
})
