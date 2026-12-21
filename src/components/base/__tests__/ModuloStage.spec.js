import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('../../../lib/tracking.js', () => ({ track: vi.fn() }))
import { track } from '../../../lib/tracking.js'
import ModuloStage from '../ModuloStage.vue'

const RouterLink = { props: ['to'], template: '<a :href="to"><slot /></a>' }
const global = { stubs: { RouterLink } }
const imagem = { src: '/fotos/06.jpg', alt: 'Braço com tatuagem oriental' }
const montar = (props) => mount(ModuloStage, { props: { titulo: 'Agenda cheia', imagem, ...props }, global })

afterEach(() => vi.clearAllMocks())

describe('ModuloStage (CF-06)', () => {
  it('rótulo opcional aparece antes do título (CF-12 do Raio-X do Posicionamento)', () => {
    const w = montar({ nivel: 1, rotulo: 'Marketing de performance para tatuagem' })
    const rotulo = w.find('.rotulo')
    expect(rotulo.text()).toBe('Marketing de performance para tatuagem')
    const ordem = [...w.element.querySelectorAll('.rotulo, h1')].map((e) => e.tagName)
    expect(ordem).toEqual(['SPAN', 'H1'])
  })
  it('sem rótulo não renderiza o elemento', () => {
    expect(montar().find('.rotulo').exists()).toBe(false)
  })
  it('é uma <section> com título em H2 por padrão', () => {
    const w = montar()
    expect(w.element.tagName).toBe('SECTION')
    expect(w.find('h2').text()).toBe('Agenda cheia')
    expect(w.find('h1').exists()).toBe(false)
  })
  it('vira H1 só com nivel=1', () => {
    const w = montar({ nivel: 1 })
    expect(w.find('h1').text()).toBe('Agenda cheia')
    expect(w.find('h2').exists()).toBe(false)
  })
  it('a section é nomeada pelo título (aria-labelledby)', () => {
    const w = montar()
    const id = w.attributes('aria-labelledby')
    expect(id).toBeTruthy()
    expect(w.find('h2').attributes('id')).toBe(id)
  })
  it('a imagem cheia é BaseImagem com prioridade (LCP) e o alt informado', () => {
    const img = montar().find('picture img')
    expect(img.attributes('alt')).toBe(imagem.alt)
    expect(img.attributes('loading')).toBe('eager')
    expect(img.attributes('fetchpriority')).toBe('high')
  })
  it('imagem decorativa sai com alt vazio', () => {
    const img = montar({ imagem: { src: imagem.src, decorativa: true } }).find('img')
    expect(img.attributes('alt')).toBe('')
  })
  it('linha de apoio aparece só quando informada', () => {
    expect(montar().find('.lead').exists()).toBe(false)
    expect(montar({ apoio: 'Sem palpite.' }).find('.lead').text()).toBe('Sem palpite.')
  })
  it('sem cta não renderiza botão', () => {
    expect(montar().find('.btn').exists()).toBe(false)
  })
  it('CTA usa CtaButton: leva ao Raio-X e rastreia a posição informada', async () => {
    const w = montar({ cta: { texto: 'Quero meu Raio-X', posicao: 'stage-sobre' } })
    const btn = w.find('a.btn')
    expect(btn.text()).toBe('Quero meu Raio-X')
    expect(btn.attributes('href')).toBe('/raio-x')
    await btn.trigger('click')
    expect(track).toHaveBeenCalledWith('clique_cta', { posicao: 'stage-sobre', origem: '' })
  })
  it('CTA sem posição usa "stage"', async () => {
    const w = montar({ cta: {} })
    await w.find('a.btn').trigger('click')
    expect(track).toHaveBeenCalledWith('clique_cta', expect.objectContaining({ posicao: 'stage' }))
  })
  it('nivel só aceita 1 ou 2', () => {
    expect(ModuloStage.props.nivel.validator(3)).toBe(false)
    expect(ModuloStage.props.nivel.validator(1)).toBe(true)
  })
})

// Monta com props inválidas sem poluir a saída com o aviso do Vue (o aviso é o comportamento esperado).
const silenciar = (fn) => {
  const original = console.warn
  console.warn = () => {}
  try {
    return fn()
  } finally {
    console.warn = original
  }
}

describe('ModuloStage — props inválidas (CI-04)', () => {
  it('titulo vazio ou só espaços é recusado pelo validator', () => {
    expect(ModuloStage.props.titulo.validator('')).toBe(false)
    expect(ModuloStage.props.titulo.validator('   ')).toBe(false)
    expect(ModuloStage.props.titulo.validator('Ok')).toBe(true)
  })
  it('imagem sem src, ou sem alt e sem decorativa, é recusada', () => {
    const v = ModuloStage.props.imagem.validator
    expect(v({ alt: 'x' })).toBe(false)
    expect(v({ src: '/fotos/06.jpg' })).toBe(false)
    expect(v({ src: '/fotos/06.jpg', alt: 'x' })).toBe(true)
    expect(v({ src: '/fotos/06.jpg', decorativa: true })).toBe(true)
  })
  it('com titulo vazio não renderiza heading vazio nem aria-labelledby órfão', () => {
    const w = silenciar(() => montar({ titulo: '  ' }))
    expect(w.find('h1, h2').exists()).toBe(false)
    expect(w.attributes('aria-labelledby')).toBeUndefined()
  })
  it('link secundário opcional (como o link do template) vira botão secundário ao lado do CTA (CF-18)', () => {
    const w = montar({ cta: { posicao: 'hero' }, link: { texto: 'Ver como funciona', para: '/metodo' } })
    const sec = w.find('.acoes a.btn--secundario')
    expect(sec.attributes('href')).toBe('/metodo')
    expect(sec.text()).toBe('Ver como funciona')
  })
  it('sem link não há botão secundário', () => {
    expect(
      montar({ cta: { posicao: 'hero' } })
        .find('.btn--secundario')
        .exists(),
    ).toBe(false)
  })
})

describe('ModuloStage — contraste do link secundário (CF-18)', () => {
  it('o botão secundário fica claro sobre o fundo escuro do Stage, como no hero antigo', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/assets/main.css', 'utf8')
    expect(css).toMatch(
      /\.modulo-stage \.btn--secundario \{[^}]*color: var\(--papel\)[^}]*border-color: var\(--apagado\)/,
    )
    expect(css).toMatch(/\.modulo-stage \.btn--secundario:hover \{[^}]*color: var\(--amarelo\)/)
  })
})

describe('ModuloStage — destaque no título (ajuste da Home)', () => {
  it('destaque vira o fim do título com o traço da marca, como no hero antigo', () => {
    const w = montar({ nivel: 1, titulo: 'Sua agenda, com os', destaque: 'clientes certos.' })
    expect(w.find('h1').text()).toBe('Sua agenda, com os clientes certos.')
    const span = w.find('h1 span.traco')
    expect(span.text()).toBe('clientes certos.')
    expect(span.find('svg[aria-hidden="true"]').exists()).toBe(true)
  })
  it('sem destaque o título não tem traço', () => {
    expect(montar({ nivel: 1 }).find('.traco').exists()).toBe(false)
  })
  it('a coluna do título no Stage é larga o bastante para a headline da Home caber em duas linhas', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/assets/main.css', 'utf8')
    const largura = Number(css.match(/\.modulo-stage h1, \.modulo-stage h2 \{[^}]*max-width: (\d+)ch/)[1])
    expect(largura).toBeGreaterThanOrEqual(28)
  })
})

describe('ModuloStage — altura mínima em 91vh (CF-01, CI-01)', () => {
  it('o Stage usa clamp(546px, 91vh, 936px) como min-height', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/assets/main.css', 'utf8')
    expect(css).toMatch(/\.modulo-stage \{[^}]*min-height: clamp\(546px, 91vh, 936px\)/)
  })
  it('não sobra o clamp antigo de 70vh no CSS', async () => {
    const { readFileSync } = await import('node:fs')
    const css = readFileSync('src/assets/main.css', 'utf8')
    expect(css).not.toContain('clamp(420px, 70vh, 720px)')
  })
})
