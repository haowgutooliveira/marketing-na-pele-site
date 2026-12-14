import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import HeroEscuro from '../../src/components/base/HeroEscuro.vue'
import PilhaPolaroid from '../../src/components/base/PilhaPolaroid.vue'
import BannerCta from '../../src/components/base/BannerCta.vue'
import PassosNumerados from '../../src/components/base/PassosNumerados.vue'
import FotoArtigo from '../../src/components/base/FotoArtigo.vue'

const router = createRouter({
  history: createMemoryHistory(),
  routes: [{ path: '/:p(.*)*', component: { template: '<i/>' } }],
})
const montar = (c, opts = {}) => mount(c, { global: { plugins: [router] }, ...opts })

beforeEach(() => {
  window.matchMedia = (q) => ({ matches: false, media: q })
  vi.useFakeTimers()
})
afterEach(() => vi.useRealTimers())

describe('HeroEscuro', () => {
  it('mostra o conteúdo do slot e esconde a palavra de fundo dos leitores de tela', () => {
    const w = montar(HeroEscuro, { props: { palavra: 'NA PELE' }, slots: { default: '<h1>Título</h1>' } })
    expect(w.find('h1').text()).toBe('Título')
    const p = w.find('.hero-escuro__palavra')
    expect(p.text()).toBe('NA PELE')
    expect(p.attributes('aria-hidden')).toBe('true')
  })
  it('sem palavra não renderiza o texto de fundo', () => {
    expect(montar(HeroEscuro).find('.hero-escuro__palavra').exists()).toBe(false)
  })
})

describe('PilhaPolaroid', () => {
  const fotos = [
    { src: '/a.jpg', alt: 'A', legenda: 'Estilo' },
    { src: '/b.jpg', alt: 'B', legenda: 'Seu trabalho' },
    { src: '/c.jpg', alt: 'C', legenda: 'Cliente certo' },
  ]
  it('renderiza 3 fotos com alt e legenda', () => {
    const w = montar(PilhaPolaroid, { props: { fotos } })
    expect(w.findAll('img').map((i) => i.attributes('alt'))).toEqual(['A', 'B', 'C'])
    expect(w.findAll('figcaption').map((c) => c.text())).toEqual(['Estilo', 'Seu trabalho', 'Cliente certo'])
  })
  it('a primeira imagem carrega já (topo da página) e as outras são preguiçosas', () => {
    const imgs = montar(PilhaPolaroid, { props: { fotos } }).findAll('img')
    expect(imgs[0].attributes('loading')).toBe('eager')
    expect(imgs[1].attributes('loading')).toBe('lazy')
  })
})

describe('BannerCta', () => {
  it('mostra o título e leva ao Raio-X com a origem', () => {
    const w = montar(BannerCta, {
      props: { titulo: 'Quer ver no seu perfil?', foto: '/f.jpg', origem: 'meu-artigo', posicao: 'fim' },
    })
    expect(w.text()).toContain('Quer ver no seu perfil?')
    expect(w.find('a').attributes('href')).toBe('/raio-x?de=meu-artigo')
    expect(w.find('img').attributes('alt')).toBe('')
  })
  it('texto padrão do botão é "Pedir meu Raio-X do Posicionamento" (CF-03)', () => {
    const w = montar(BannerCta, { props: { titulo: 'T', foto: '/f.jpg' } })
    expect(w.find('a').text()).toBe('Pedir meu Raio-X do Posicionamento')
  })
  it('nota opcional aparece abaixo do botão só quando informada', () => {
    expect(
      montar(BannerCta, { props: { titulo: 'T', foto: '/f.jpg' } })
        .find('.banner-cta__nota')
        .exists(),
    ).toBe(false)
    const w = montar(BannerCta, { props: { titulo: 'T', foto: '/f.jpg', nota: 'Gratuito. Feito à mão.' } })
    expect(w.find('.banner-cta__nota').text()).toBe('Gratuito. Feito à mão.')
  })
})

describe('PassosNumerados', () => {
  it('lista ordenada com 01, 02, 03…', () => {
    const w = montar(PassosNumerados, {
      props: {
        itens: [
          { titulo: 'A', texto: 'a' },
          { titulo: 'B', texto: 'b' },
        ],
      },
    })
    expect(w.find('ol').exists()).toBe(true)
    expect(w.findAll('li .passo__n').map((n) => n.text())).toEqual(['01', '02'])
    expect(w.text()).toContain('B')
  })
})

describe('FotoArtigo (CI-17)', () => {
  it('tem alt, proporção fixa, dimensões e carregamento preguiçoso', () => {
    const w = montar(FotoArtigo, {
      props: { src: '/x.jpg', alt: 'Descrição', proporcao: '4/3', largura: 800, altura: 600 },
    })
    const i = w.find('img')
    expect(i.attributes('alt')).toBe('Descrição')
    expect(i.attributes('loading')).toBe('lazy')
    expect(i.attributes('width')).toBe('800')
    expect(w.attributes('style')).toContain('aspect-ratio: 4/3')
  })
  it('se a imagem falha, mantém a caixa e marca a falha sem esconder o alt', async () => {
    const w = montar(FotoArtigo, { props: { src: '/x.jpg', alt: 'Descrição' } })
    await w.find('img').trigger('error')
    expect(w.classes()).toContain('foto--falhou')
    expect(w.find('img').attributes('alt')).toBe('Descrição')
  })
})
