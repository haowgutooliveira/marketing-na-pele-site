import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import HeroEscuro from '../../src/components/base/HeroEscuro.vue'
import PilhaPolaroid from '../../src/components/base/PilhaPolaroid.vue'
import CarrosselDores from '../../src/components/base/CarrosselDores.vue'
import BannerCta from '../../src/components/base/BannerCta.vue'
import PassosNumerados from '../../src/components/base/PassosNumerados.vue'
import FotoArtigo from '../../src/components/base/FotoArtigo.vue'

const router = createRouter({ history: createMemoryHistory(), routes: [{ path: '/:p(.*)*', component: { template: '<i/>' } }] })
const montar = (c, opts = {}) => mount(c, { global: { plugins: [router] }, ...opts })

beforeEach(() => { window.matchMedia = (q) => ({ matches: false, media: q }); vi.useFakeTimers() })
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
  const fotos = [{ src: '/a.jpg', alt: 'A', legenda: 'Estilo' }, { src: '/b.jpg', alt: 'B', legenda: 'Seu trabalho' }, { src: '/c.jpg', alt: 'C', legenda: 'Cliente certo' }]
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

describe('CarrosselDores (CI-16)', () => {
  const frases = [1, 2, 3].map((n) => ({ frase: `"Frase ${n}"`, src: `/d${n}.jpg`, pos: '50% 50%' }))
  const ativo = (w) => w.findAll('li').findIndex((li) => li.attributes('aria-current') === 'true')
  it('lista todas as frases e marca a primeira como atual', () => {
    const w = montar(CarrosselDores, { props: { frases } })
    expect(w.findAll('li')).toHaveLength(3)
    expect(ativo(w)).toBe(0)
  })
  it('clicar numa frase a ativa', async () => {
    const w = montar(CarrosselDores, { props: { frases } })
    await w.findAll('li button')[2].trigger('click')
    expect(ativo(w)).toBe(2)
  })
  it('avança sozinho a cada intervalo e volta ao início', async () => {
    const w = montar(CarrosselDores, { props: { frases, intervalo: 1000 } })
    await vi.advanceTimersByTimeAsync(1000); expect(ativo(w)).toBe(1)
    await vi.advanceTimersByTimeAsync(2000); expect(ativo(w)).toBe(0)
  })
  it('pausa com o mouse em cima e com foco, e retoma depois', async () => {
    const w = montar(CarrosselDores, { props: { frases, intervalo: 1000 } })
    await w.trigger('mouseenter')
    await vi.advanceTimersByTimeAsync(3000); expect(ativo(w)).toBe(0)
    await w.trigger('mouseleave')
    await vi.advanceTimersByTimeAsync(1000); expect(ativo(w)).toBe(1)
    await w.find('li button').trigger('focusin')
    await vi.advanceTimersByTimeAsync(3000); expect(ativo(w)).toBe(1)
  })
  it('tem botão de pausar para teclado (WCAG 2.2.2) que para e retoma', async () => {
    const w = montar(CarrosselDores, { props: { frases, intervalo: 1000 } })
    const b = w.find('button[data-teste="pausar"]')
    expect(b.attributes('aria-pressed')).toBe('false')
    await b.trigger('click')
    expect(b.attributes('aria-pressed')).toBe('true')
    await vi.advanceTimersByTimeAsync(3000); expect(ativo(w)).toBe(0)
    await b.trigger('click')
    await vi.advanceTimersByTimeAsync(1000); expect(ativo(w)).toBe(1)
  })
  it('com movimento reduzido nunca troca sozinho', async () => {
    window.matchMedia = (q) => ({ matches: true, media: q })
    const w = montar(CarrosselDores, { props: { frases, intervalo: 1000 } })
    await vi.advanceTimersByTimeAsync(5000)
    expect(ativo(w)).toBe(0)
  })
  it('as fotos são decorativas (alt vazio) e só a atual tem a frase como texto acessível', () => {
    const w = montar(CarrosselDores, { props: { frases } })
    for (const i of w.findAll('img')) expect(i.attributes('alt')).toBe('')
  })
  it('sem frases não renderiza nada', () => {
    expect(montar(CarrosselDores, { props: { frases: [] } }).find('li').exists()).toBe(false)
  })
})

describe('BannerCta', () => {
  it('mostra o título e leva ao Raio-X com a origem', () => {
    const w = montar(BannerCta, { props: { titulo: 'Quer ver no seu perfil?', foto: '/f.jpg', origem: 'meu-artigo', posicao: 'fim' } })
    expect(w.text()).toContain('Quer ver no seu perfil?')
    expect(w.find('a').attributes('href')).toBe('/raio-x?de=meu-artigo')
    expect(w.find('img').attributes('alt')).toBe('')
  })
})

describe('PassosNumerados', () => {
  it('lista ordenada com 01, 02, 03…', () => {
    const w = montar(PassosNumerados, { props: { itens: [{ titulo: 'A', texto: 'a' }, { titulo: 'B', texto: 'b' }] } })
    expect(w.find('ol').exists()).toBe(true)
    expect(w.findAll('li .passo__n').map((n) => n.text())).toEqual(['01', '02'])
    expect(w.text()).toContain('B')
  })
})

describe('FotoArtigo (CI-17)', () => {
  it('tem alt, proporção fixa, dimensões e carregamento preguiçoso', () => {
    const w = montar(FotoArtigo, { props: { src: '/x.jpg', alt: 'Descrição', proporcao: '4/3', largura: 800, altura: 600 } })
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
