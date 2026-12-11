import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoJornada from '../SecaoJornada.vue'

let w
const montar = async (comp, props) => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: {} }] })
  w = mount(comp, { props, global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return w
}
afterEach(() => w?.unmount())

describe('SecaoJornada (CF-15)', () => {
  const dados = {
    titulo: 'A jornada do cliente',
    etapas: [
      { nome: 'Atrair', texto: 'Encontra.' },
      { nome: 'Ativar', texto: 'Decide.' },
    ],
    cta: { texto: 'Ver isso aplicado', posicao: 'fim' },
  }
  it('etapas numeradas 01, 02… com nome e texto', async () => {
    await montar(SecaoJornada, dados)
    const lis = w.findAll('ol.jornada li')
    expect(lis).toHaveLength(2)
    expect(lis[0].find('.jornada__n').text()).toBe('01 →')
    expect(lis[1].find('strong').text()).toBe('Ativar')
    expect(lis[1].text()).toContain('Decide.')
  })
  it('H2 e CTA vêm do JSON', async () => {
    await montar(SecaoJornada, dados)
    expect(w.find('h2').text()).toBe('A jornada do cliente')
    expect(w.find('a[href="/raio-x"]').text()).toBe('Ver isso aplicado')
  })
})
