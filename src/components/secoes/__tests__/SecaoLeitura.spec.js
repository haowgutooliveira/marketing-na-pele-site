import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import SecaoLeitura from '../SecaoLeitura.vue'

let w
const montar = async (props) => {
  const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: {} }] })
  w = mount(SecaoLeitura, { props, global: { plugins: [router] }, attachTo: document.body })
  await flushPromises()
  return w
}
afterEach(() => w?.unmount())

describe('SecaoLeitura (CF-17)', () => {
  it('blocos viram H2 + parágrafo, na ordem, sem lead, lista nem botão', async () => {
    await montar({
      titulo: 'Privacidade',
      blocos: [
        { titulo: 'Quais dados', texto: 'Nome e @.' },
        { titulo: 'Exclusão', texto: 'A qualquer momento.' },
      ],
    })
    expect(w.find('section.pagina.leitura h1').text()).toBe('Privacidade')
    expect(w.findAll('h2').map((h) => h.text())).toEqual(['Quais dados', 'Exclusão'])
    expect(w.findAll('p').map((p) => p.text())).toEqual(['Nome e @.', 'A qualquer momento.'])
    expect(w.find('.lead').exists()).toBe(false)
    expect(w.find('.lista-simples').exists()).toBe(false)
  })
  it('lista ordenada com lead e botão secundário', async () => {
    await montar({
      titulo: 'Recebemos',
      lead: 'Veja o que acontece:',
      lista: { ordenada: true, itens: [{ texto: 'Um.' }, { texto: 'Dois.' }] },
      botao: { texto: 'Ler os artigos', para: '/blog', variante: 'secundario' },
    })
    expect(w.find('.lead').text()).toBe('Veja o que acontece:')
    expect(w.findAll('ol.lista-simples li').map((l) => l.text())).toEqual(['Um.', 'Dois.'])
    expect(w.find('p a[href="/blog"]').text()).toBe('Ler os artigos')
  })
  it('itens com "para" viram links internos numa lista não ordenada', async () => {
    await montar({
      titulo: 'Página não encontrada',
      lista: {
        itens: [
          { texto: 'Início', para: '/' },
          { texto: 'Blog', para: '/blog' },
        ],
      },
    })
    const links = w.findAll('ul.lista-simples li a')
    expect(links.map((a) => a.attributes('href'))).toEqual(['/', '/blog'])
    expect(links[1].text()).toBe('Blog')
  })
})
