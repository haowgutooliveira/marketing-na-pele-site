import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import axe from 'axe-core'
import MuralDores from '../../src/components/base/MuralDores.vue'
import { abrir } from '../helpers.js'

const css = readFileSync('src/assets/main.css', 'utf8')
const frases = [1, 2, 3, 4, 5, 6].map((n) => ({ frase: `"Frase ${n}"`, src: `/d${n}.jpg`, pos: '50% 50%' }))
const montar = (props = { frases }, opts = {}) => mount(MuralDores, { props, ...opts })
const atual = (w) => w.findAll('.mural__frase').findIndex((li) => li.attributes('aria-current') === 'true')
const topo = (w) => w.findAll('.mural__polaroide').findIndex((p) => p.classes('mural__polaroide--topo'))

beforeEach(() => {
  window.matchMedia = (q) => ({ matches: false, media: q })
  vi.useFakeTimers()
})
afterEach(() => vi.useRealTimers())

describe('CF-33 pilha e frases em volta', () => {
  it('renderiza 6 polaroides empilhadas e 6 frases, 3 de cada lado', () => {
    const w = montar()
    expect(w.findAll('.mural__polaroide')).toHaveLength(6)
    const lis = w.findAll('.mural__frase')
    expect(lis).toHaveLength(6)
    expect(lis.slice(0, 3).every((l) => l.classes('mural__frase--esq'))).toBe(true)
    expect(lis.slice(3).every((l) => l.classes('mural__frase--dir'))).toBe(true)
  })
  it('cada polaroide tem inclinação própria e a primeira começa no topo', () => {
    const w = montar()
    const rot = w.findAll('.mural__polaroide').map((p) => p.attributes('style'))
    expect(new Set(rot).size).toBe(6)
    expect(topo(w)).toBe(0)
  })
  it('as fotos são decorativas e a pilha some para leitores de tela', () => {
    const w = montar()
    expect(w.find('.mural__pilha').attributes('aria-hidden')).toBe('true')
    for (const i of w.findAll('img')) expect(i.attributes('alt')).toBe('')
  })
})

describe('CF-34 troca automática', () => {
  it('leva polaroide e frase juntas, a cada intervalo, e volta ao início', async () => {
    const w = montar({ frases, intervalo: 1000 })
    await vi.advanceTimersByTimeAsync(1000)
    expect([atual(w), topo(w)]).toEqual([1, 1])
    await vi.advanceTimersByTimeAsync(5000)
    expect([atual(w), topo(w)]).toEqual([0, 0])
  })
})

describe('CF-35 e CF-36 interação e pausa', () => {
  it('clicar, focar ou passar o mouse na frase traz a polaroide dela ao topo', async () => {
    const w = montar({ frases, intervalo: 1000 })
    await w.findAll('.mural__frase button')[2].trigger('click')
    expect([atual(w), topo(w)]).toEqual([2, 2])
    await w.findAll('.mural__frase button')[4].trigger('focus')
    expect([atual(w), topo(w)]).toEqual([4, 4])
    await w.findAll('.mural__frase button')[5].trigger('mouseenter')
    expect([atual(w), topo(w)]).toEqual([5, 5])
  })
  it('pausa com mouse ou foco e retoma ao sair', async () => {
    const w = montar({ frases, intervalo: 1000 })
    await w.find('.mural__pilha').trigger('mouseenter')
    await vi.advanceTimersByTimeAsync(3000)
    expect(atual(w)).toBe(0)
    await w.find('.mural__pilha').trigger('mouseleave')
    await vi.advanceTimersByTimeAsync(1000)
    expect(atual(w)).toBe(1)
    await w.trigger('focusin')
    await vi.advanceTimersByTimeAsync(3000)
    expect(atual(w)).toBe(1)
  })
  it('botão de pausa (WCAG 2.2.2) com aria-pressed para e retoma', async () => {
    const w = montar({ frases, intervalo: 1000 })
    const b = w.find('button[data-teste="pausar"]')
    expect(b.attributes('aria-pressed')).toBe('false')
    await b.trigger('click')
    expect(b.attributes('aria-pressed')).toBe('true')
    await vi.advanceTimersByTimeAsync(3000)
    expect(atual(w)).toBe(0)
    await b.trigger('click')
    await vi.advanceTimersByTimeAsync(1000)
    expect(atual(w)).toBe(1)
  })
})

describe('BUG troca automática não pode travar', () => {
  it('mouse parado em área vazia da seção não pausa a troca', async () => {
    const w = montar({ frases, intervalo: 1000 })
    await w.trigger('mouseenter')
    await vi.advanceTimersByTimeAsync(1000)
    expect(atual(w)).toBe(1)
  })
  it('depois de clicar numa frase com o mouse a troca continua dali', async () => {
    const w = montar({ frases, intervalo: 1000 })
    const b = w.findAll('.mural__frase button')[2]
    await b.trigger('mouseenter')
    await b.trigger('focusin')
    await b.trigger('click', { detail: 1 })
    await b.trigger('mouseleave')
    expect(atual(w)).toBe(2)
    await vi.advanceTimersByTimeAsync(1000)
    expect(atual(w)).toBe(3)
  })
  it('foco de teclado numa frase pausa e soltar o foco retoma', async () => {
    const w = montar({ frases, intervalo: 1000 })
    const b = w.findAll('.mural__frase button')[1]
    await b.trigger('focus')
    await b.trigger('focusin')
    await vi.advanceTimersByTimeAsync(3000)
    expect(atual(w)).toBe(1)
    await b.trigger('focusout')
    await vi.advanceTimersByTimeAsync(1000)
    expect(atual(w)).toBe(2)
  })
})

describe('CF-37 sem JS', () => {
  it('o HTML inicial já traz todas as frases, a pilha e só a 1ª no topo', () => {
    const w = montar()
    expect(w.text()).toContain('"Frase 6"')
    expect(w.findAll('.mural__polaroide--topo')).toHaveLength(1)
  })
})

describe('CF-38 Home', () => {
  it('usa o mural e não o carrossel antigo', async () => {
    document.body.innerHTML = ''
    const w = await abrir('/')
    expect(w.find('.mural').exists()).toBe(true)
    expect(w.findAll('.mural__frase')).toHaveLength(6)
    expect(w.find('.dores').exists()).toBe(false)
    expect(w.find('h2').text()).toContain('Você já pensou')
  })
})

describe('CF-39 mobile (CSS)', () => {
  it('tem breakpoint estreito com as frases ao redor da pilha e fonte >= 0.85rem', () => {
    expect(css).toMatch(/@media \(max-width: \d+px\)[^{]*\{[^@]*\.mural/s)
    expect(css).toMatch(/\.mural__frase button[^}]*font[^}]*\.(8[5-9]|9\d?|1)\d*rem/s)
  })
})

describe('CI-20 movimento reduzido', () => {
  it('não troca sozinho, não mostra pausa, mas a seleção manual funciona', async () => {
    window.matchMedia = (q) => ({ matches: true, media: q })
    const w = montar({ frases, intervalo: 1000 })
    await vi.advanceTimersByTimeAsync(5000)
    expect(atual(w)).toBe(0)
    expect(w.find('button[data-teste="pausar"]').exists()).toBe(false)
    await w.findAll('.mural__frase button')[3].trigger('click')
    expect(topo(w)).toBe(3)
  })
  it('o CSS desliga transições do mural com prefers-reduced-motion', () => {
    expect(css).toMatch(/prefers-reduced-motion: reduce\)[^]*\.mural__polaroide[^}]*transition: none/)
  })
})

describe('CI-21 poucos itens', () => {
  it('sem frases não renderiza nada', () => {
    expect(montar({ frases: [] }).find('.mural').exists()).toBe(false)
  })
  it('com 1 frase não cria pausa nem troca', async () => {
    const w = montar({ frases: [frases[0]], intervalo: 1000 })
    expect(w.find('button[data-teste="pausar"]').exists()).toBe(false)
    await vi.advanceTimersByTimeAsync(3000)
    expect(atual(w)).toBe(0)
  })
})

describe('CI-22 foto que falha', () => {
  it('mantém a moldura de papel e fundo escuro sob a imagem', () => {
    expect(css).toMatch(/\.mural__polaroide\s*\{[^}]*background: #fff/)
    expect(css).toMatch(/\.mural__polaroide img\s*\{[^}]*background: var\(--carvao\)/)
  })
})

describe('moldura de polaroide (visual)', () => {
  it('moldura branca com borda fina, margem inferior larga e foto com leve profundidade', () => {
    const regra = css.match(/\.mural__polaroide\s*\{([^}]*)\}/)[1]
    expect(regra).toMatch(/background: #fff/)
    expect(regra).toMatch(/border: 1px solid/)
    const pad = regra.match(/padding: (\d+)px (\d+)px (\d+)px/)
    expect(Number(pad[3])).toBeGreaterThanOrEqual(Number(pad[1]) * 3)
    expect(css).toMatch(/\.mural__polaroide img\s*\{[^}]*box-shadow: inset/)
  })
})

describe('CI-23 e CI-24 acessibilidade e teclado', () => {
  it('axe sem violações', async () => {
    vi.useRealTimers()
    const w = mount(MuralDores, { props: { frases }, attachTo: document.body })
    const r = await axe.run(w.element, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
    expect(r.violations).toEqual([])
    w.unmount()
  })
  it('cada frase é um <button> alcançável por Tab e a atual é anunciada', () => {
    const w = montar()
    const bs = w.findAll('.mural__frase button')
    expect(bs).toHaveLength(6)
    for (const b of bs) expect(b.attributes('tabindex')).toBeUndefined()
    expect(w.findAll('[aria-current="true"]')).toHaveLength(1)
  })
  it('alvos de toque têm pelo menos 24px de altura', () => {
    expect(css).toMatch(/\.mural__frase button\s*\{[^}]*min-height: (2[4-9]|[3-9]\d)px/)
  })
})
