import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { vReveal } from '../../src/lib/reveal.js'

let observers
beforeEach(() => {
  observers = []
  window.IntersectionObserver = class {
    constructor(cb) {
      this.cb = cb
      this.alvos = []
      observers.push(this)
    }
    observe(e) {
      this.alvos.push(e)
    }
    unobserve() {}
    disconnect() {}
  }
  Element.prototype.animate = vi.fn()
  window.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })
})
afterEach(() => {
  delete window.IntersectionObserver
  vi.restoreAllMocks()
})

const el = () => {
  const e = document.createElement('div')
  document.body.append(e)
  e.getBoundingClientRect = () => ({ top: 5000 })
  return e
}

describe('CF-21 v-reveal', () => {
  it('anima quando o elemento entra na tela', () => {
    const e = el()
    vReveal.mounted(e)
    expect(e.animate).not.toHaveBeenCalled()
    observers[0].cb([{ isIntersecting: true, target: e }])
    expect(e.animate).toHaveBeenCalledTimes(1)
  })
  it('não esconde o conteúdo antes da animação (sem classe ou estilo de opacidade 0)', () => {
    const e = el()
    vReveal.mounted(e)
    expect(e.style.opacity).toBe('')
    expect(e.className).toBe('')
  })
  it('com movimento reduzido nunca anima', () => {
    window.matchMedia = (q) => ({ matches: true, media: q })
    const e = el()
    vReveal.mounted(e)
    expect(observers).toHaveLength(0)
    expect(e.animate).not.toHaveBeenCalled()
  })
  it('sem IntersectionObserver o conteúdo continua visível e nada quebra', () => {
    delete window.IntersectionObserver
    const e = el()
    expect(() => vReveal.mounted(e)).not.toThrow()
    expect(e.animate).not.toHaveBeenCalled()
  })
})
