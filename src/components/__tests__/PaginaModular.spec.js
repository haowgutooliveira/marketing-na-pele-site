import { describe, it, expect, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createHead } from '@unhead/vue/client'
import PaginaModular from '../PaginaModular.vue'
import { validarPagina, MODULOS } from '../../lib/paginas.js'
import { COMPONENTES } from '../paginaModularComponentes.js'
import { cfgSeo } from '../../composables/useSeo.js'
import { montarUrl } from '../../lib/seo.js'

const json = () => ({
  seo: { titulo: 'Sobre | Marketing na Pele', descricao: 'Quem somos.', caminho: '/sobre' },
  components: [
    { component: 'ModuloTextoCompleto', data: { titulo: 'Primeiro', texto: 'Um.' } },
    { component: 'ModuloImagem', data: { imagem: { src: '/fotos/06.jpg', alt: 'Foto' }, legenda: 'Legenda' } },
    { component: 'ModuloTextoCompleto', data: { titulo: 'Terceiro', texto: 'Três.' } },
  ],
})

let w
const montar = async (pagina = validarPagina(json(), 'sobre.json')) => {
  w = mount(PaginaModular, { props: { pagina }, global: { plugins: [createHead()] }, attachTo: document.body })
  await flushPromises()
  await new Promise((r) => setTimeout(r, 20))
  return w
}
afterEach(() => w?.unmount())

describe('PaginaModular (CF-11)', () => {
  it('todo módulo do registro tem componente mapeado (e vice-versa)', () => {
    expect(Object.keys(COMPONENTES).sort()).toEqual(Object.keys(MODULOS).sort())
  })
  it('renderiza os módulos na ordem do JSON, sem wrapper extra', async () => {
    await montar()
    const raizes = [...document.body.querySelectorAll('.modulo-texto, .modulo-imagem')]
    expect(raizes.map((el) => el.className.split(' ').find((c) => c.startsWith('modulo-')))).toEqual([
      'modulo-texto',
      'modulo-imagem',
      'modulo-texto',
    ])
    expect(raizes[0].querySelector('h2').textContent).toBe('Primeiro')
    expect(raizes[2].querySelector('h2').textContent).toBe('Terceiro')
    expect(w.find('figcaption').text()).toBe('Legenda')
  })
  it('aplica título e descrição do seo do JSON', async () => {
    await montar()
    expect(document.title).toBe('Sobre | Marketing na Pele')
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe('Quem somos.')
    expect(document.querySelector('meta[property="og:title"]').getAttribute('content')).toBe(
      'Sobre | Marketing na Pele',
    )
  })
  it('canonical é a URL absoluta do caminho do JSON', async () => {
    await montar()
    expect(document.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(montarUrl(cfgSeo, '/sobre'))
  })
  it('noindex do JSON vira robots noindex (Obrigado/404)', async () => {
    const j = json()
    j.seo = { ...j.seo, caminho: '/obrigado', noindex: true }
    await montar(validarPagina(j, 'obrigado.json'))
    expect(document.querySelector('meta[name="robots"]').getAttribute('content')).toBe('noindex, nofollow')
  })
})
