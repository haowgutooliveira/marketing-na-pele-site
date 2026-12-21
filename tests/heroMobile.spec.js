// Legibilidade dos heros com foto no celular (auditoria-UX): véu forte atrás do texto, respiro do rótulo, traço contido.
import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

const css = readFileSync('src/assets/main.css', 'utf8')
const mobile = css.slice(css.lastIndexOf('/* hero mobile */'))

describe('heros com foto no celular', () => {
  it('CF-01: o bloco mobile do hero existe, no fim do arquivo', () => {
    expect(css).toContain('/* hero mobile */')
    expect(mobile).toContain('@media (max-width: 899px)')
  })
  it('CF-02: o véu nunca fica abaixo de 65% atrás do texto', () => {
    const veu = mobile.match(/\.modulo-stage::before\s*{[^}]*}/)?.[0] ?? ''
    const alfas = [...veu.matchAll(/rgba\(20, 20, 20, \.(\d+)\)/g)].map((m) => Number('0.' + m[1]))
    expect(alfas.length).toBeGreaterThan(1)
    expect(Math.min(...alfas)).toBeGreaterThanOrEqual(0.65)
  })
  it('CF-03: rótulo e título têm 16px de respiro (em todas as larguras)', () => {
    expect(css).toMatch(/\.modulo-stage h1[^{]*{[^}]*margin: 16px 0 0/)
  })
  it('CF-04: parágrafo e selos em --papel e sombra de texto no título', () => {
    expect(mobile).toMatch(/\.modulo-stage \.lead[^{]*{[^}]*color: var\(--papel\)/)
    expect(mobile).toMatch(/\.modulo-stage h1[^{]*{[^}]*text-shadow/)
  })
  it('CF-05: o traço amarelo fica contido na linha (sem sobra para cima nem para a esquerda além de 4%)', () => {
    const m = mobile.match(/\.modulo-stage \.traco svg\s*{([^}]*)}/)?.[1] ?? ''
    expect(m).toMatch(/left: -[0-4]%/)
    expect(m).toMatch(/top: -(\d|1[0-2])%/)
  })
})
