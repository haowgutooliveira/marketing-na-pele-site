import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseImagem from '../BaseImagem.vue'
import manifesto from '../../../data/imagens.json'

const conhecida = '/fotos/06.jpg'
afterEach(() => vi.restoreAllMocks())

describe('BaseImagem (CF-04)', () => {
  it('foto do manifesto vira <picture> com AVIF e WebP, srcset, sizes e dimensões reais', () => {
    const w = mount(BaseImagem, { props: { src: conhecida, alt: 'Braço tatuado' } })
    const [avif, webp] = w.findAll('picture > source')
    expect(avif.attributes('type')).toBe('image/avif')
    expect(webp.attributes('type')).toBe('image/webp')
    expect(avif.attributes('srcset')).toMatch(/06-480\.avif 480w/)
    expect(webp.attributes('sizes')).toBe('100vw')
    const img = w.find('picture > img')
    expect(img.attributes('alt')).toBe('Braço tatuado')
    expect(img.attributes('width')).toBe(String(manifesto[conhecida].w))
    expect(img.attributes('height')).toBe(String(manifesto[conhecida].h))
    expect(img.attributes('src')).toMatch(/\/fotos\/06\.jpg$/)
  })
  it('padrão é lazy + async; prioridade troca para eager + fetchpriority high', () => {
    const lazy = mount(BaseImagem, { props: { src: conhecida, alt: 'x' } }).find('img')
    expect(lazy.attributes('loading')).toBe('lazy')
    expect(lazy.attributes('decoding')).toBe('async')
    expect(lazy.attributes('fetchpriority')).toBeUndefined()
    const lcp = mount(BaseImagem, { props: { src: conhecida, alt: 'x', prioridade: true } }).find('img')
    expect(lcp.attributes('loading')).toBe('eager')
    expect(lcp.attributes('fetchpriority')).toBe('high')
  })
  it('largura/altura explícitas vencem o manifesto e sizes é configurável', () => {
    const w = mount(BaseImagem, { props: { src: conhecida, alt: 'x', largura: 600, altura: 750, sizes: '50vw' } })
    expect(w.find('img').attributes('width')).toBe('600')
    expect(w.find('img').attributes('height')).toBe('750')
    expect(w.find('source').attributes('sizes')).toBe('50vw')
  })
  it('atributos extras (class, style, @error) vão para o <img>', async () => {
    const onError = vi.fn()
    const w = mount(BaseImagem, {
      props: { src: conhecida, alt: 'x' },
      attrs: { class: 'capa', style: 'object-position: 50% 20%', onError },
    })
    const img = w.find('img')
    expect(img.classes()).toContain('capa')
    expect(img.attributes('style')).toContain('object-position')
    await img.trigger('error')
    expect(onError).toHaveBeenCalled()
  })
  it('imagem fora do manifesto (com dimensões) vira <img> simples, sem <source>', () => {
    const w = mount(BaseImagem, { props: { src: '/a.jpg', alt: 'A', largura: 10, altura: 10 } })
    expect(w.findAll('source')).toHaveLength(0)
    expect(w.find('img').attributes('alt')).toBe('A')
  })
})

describe('BaseImagem: casos infelizes (CI-02, CI-03)', () => {
  it('sem alt e sem decorativa: erro em desenvolvimento', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => mount(BaseImagem, { props: { src: conhecida } })).toThrow(/alt/)
  })
  it('decorativa gera alt vazio', () => {
    const w = mount(BaseImagem, { props: { src: conhecida, decorativa: true } })
    expect(w.find('img').attributes('alt')).toBe('')
  })
  it('fora do manifesto e sem dimensões: erro dizendo o caminho', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(() => mount(BaseImagem, { props: { src: '/fotos/nao-existe.jpg', alt: 'x' } })).toThrow(/nao-existe\.jpg/)
  })
})

describe('BaseImagem: carregamento (CF-05)', () => {
  it('carregamento eager sem prioridade não marca fetchpriority', () => {
    const img = mount(BaseImagem, { props: { src: conhecida, alt: 'x', carregamento: 'eager' } }).find('img')
    expect(img.attributes('loading')).toBe('eager')
    expect(img.attributes('fetchpriority')).toBeUndefined()
  })
  it('carregamento só aceita lazy ou eager', () => {
    expect(BaseImagem.props.carregamento.validator('rapido')).toBe(false)
    expect(BaseImagem.props.carregamento.validator('lazy')).toBe(true)
  })
})
