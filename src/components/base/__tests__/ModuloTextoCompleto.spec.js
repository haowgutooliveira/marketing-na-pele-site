import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModuloTextoCompleto from '../ModuloTextoCompleto.vue'
import { markdownSeguro } from '../../../lib/markdown.js'

const montar = (props) => mount(ModuloTextoCompleto, { props: { titulo: 'Como trabalhamos', texto: 'Olá', ...props } })

describe('markdownSeguro (CF-07)', () => {
  it('markdown vira HTML', () => {
    const html = markdownSeguro('**forte** e *ênfase*\n\n- um\n- dois')
    expect(html).toContain('<strong>forte</strong>')
    expect(html).toContain('<em>ênfase</em>')
    expect(html).toMatch(/<ul>\s*<li>um<\/li>/)
  })
  it('HTML cru e <script> são escapados, nunca viram tags', () => {
    const html = markdownSeguro('<script>alert(1)</script> e <b onclick="x()">oi</b>')
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<b ')
    expect(html).toContain('&lt;script&gt;')
  })
  it('link javascript: não vira link', () => {
    expect(markdownSeguro('[clique](javascript:alert(1))')).not.toContain('href="javascript:')
  })
  it('links externos ganham rel="noopener noreferrer"; internos não', () => {
    const html = markdownSeguro('[fora](https://instagram.com/x) e [dentro](/metodo)')
    expect(html).toContain('<a href="https://instagram.com/x" rel="noopener noreferrer">fora</a>')
    expect(html).toContain('<a href="/metodo">dentro</a>')
  })
  it('texto vazio vira string vazia', () => {
    expect(markdownSeguro('')).toBe('')
  })
})

describe('ModuloTextoCompleto (CF-07)', () => {
  it('é uma <section> nomeada pelo título em H2', () => {
    const w = montar()
    expect(w.element.tagName).toBe('SECTION')
    const h2 = w.find('h2')
    expect(h2.text()).toBe('Como trabalhamos')
    expect(w.attributes('aria-labelledby')).toBe(h2.attributes('id'))
  })
  it('renderiza o markdown no corpo', () => {
    const w = montar({ texto: 'Primeiro **parágrafo**.\n\nSegundo.' })
    const corpo = w.find('.corpo')
    expect(corpo.findAll('p')).toHaveLength(2)
    expect(corpo.find('strong').text()).toBe('parágrafo')
  })
  it('HTML cru vindo do conteúdo não vira elemento', () => {
    const w = montar({ texto: '<img src=x onerror="alert(1)">' })
    expect(w.find('.corpo img').exists()).toBe(false)
  })
  it('link externo no corpo sai com rel noopener', () => {
    const w = montar({ texto: '[Insta](https://instagram.com/x)' })
    expect(w.find('.corpo a').attributes('rel')).toBe('noopener noreferrer')
  })
  it('fundo claro opcional via prop', () => {
    expect(montar().classes()).not.toContain('secao--claro')
    expect(montar({ fundo: 'claro' }).classes()).toContain('secao--claro')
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

describe('ModuloTextoCompleto — props inválidas (CI-04)', () => {
  it('titulo vazio é recusado e fundo fora do enum também', () => {
    expect(ModuloTextoCompleto.props.titulo.validator(' ')).toBe(false)
    expect(ModuloTextoCompleto.props.fundo.validator('escuro')).toBe(false)
    expect(ModuloTextoCompleto.props.fundo.validator('claro')).toBe(true)
  })
  it('com titulo vazio não renderiza heading vazio nem aria-labelledby órfão', () => {
    const w = silenciar(() => montar({ titulo: '' }))
    expect(w.find('h2').exists()).toBe(false)
    expect(w.attributes('aria-labelledby')).toBeUndefined()
  })
})
