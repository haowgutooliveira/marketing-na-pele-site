import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoSobre from '../SecaoSobre.vue'

const dados = (extra = {}) => ({
  rotulo: 'Sobre',
  titulo: 'Guto Oliveira',
  foto: { src: '/fotos/guto.jpg', alt: 'Guto Oliveira, fundador' },
  lead: 'Fundador e quem atende.',
  texto: 'A Marketing na Pele nasceu para tatuadores.',
  cta: { texto: 'Pedir o meu Raio-X', posicao: 'fim' },
  ...extra,
})

let w
const montar = async (props) => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: {} }] })
  w = mount(SecaoSobre, { props, global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return w
}
afterEach(() => w?.unmount())

describe('SecaoSobre (CF-14)', () => {
  it('renderiza rótulo, H1, lead, texto e foto do JSON', async () => {
    await montar(dados())
    expect(w.find('.rotulo').text()).toBe('Sobre')
    expect(w.find('h1').text()).toBe('Guto Oliveira')
    expect(w.find('.lead').text()).toBe('Fundador e quem atende.')
    expect(w.text()).toContain('A Marketing na Pele nasceu para tatuadores.')
    expect(w.find('img').attributes('alt')).toBe('Guto Oliveira, fundador')
  })
  it('CTA leva ao Raio-X com o texto do JSON', async () => {
    await montar(dados())
    const a = w.find('a[href="/raio-x"]')
    expect(a.text()).toBe('Pedir o meu Raio-X')
  })
  it('trajetória vazia ou ausente: sem bloco (nada inventado)', async () => {
    await montar(dados({ trajetoria: [] }))
    expect(w.find('[data-teste="trajetoria"]').exists()).toBe(false)
    w.unmount()
    await montar(dados())
    expect(w.find('[data-teste="trajetoria"]').exists()).toBe(false)
  })
  it('trajetória com itens vira H2 + lista, na ordem', async () => {
    await montar(dados({ trajetoria: ['Primeiro fato', 'Segundo fato'] }))
    const bloco = w.find('[data-teste="trajetoria"]')
    expect(bloco.find('h2').text()).toBe('Trajetória')
    expect(bloco.findAll('li').map((li) => li.text())).toEqual(['Primeiro fato', 'Segundo fato'])
  })
})
