import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { mount } from '@vue/test-utils'
import HeroEscuro from '../../src/components/base/HeroEscuro.vue'

const css = readFileSync('src/assets/main.css', 'utf8')
const CLAMP_H1 = 'clamp(2.1rem, 5.7vw, 4.25rem)'

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// corpo da regra `seletor { ... }` fora de @media (o seletor pode estar numa lista)
const regra = (sel, fonte = css) => {
  const re = new RegExp(`(?:^|[}\\n])\\s*(?:[^{}]*,\\s*)?${esc(sel)}\\s*(?:,[^{}]*)?\\{([^}]*)\\}`, 'm')
  return fonte.match(re)?.[1] ?? null
}
const bloco = (cabecalho) => {
  const ini = css.indexOf(cabecalho)
  if (ini < 0) return ''
  let i = css.indexOf('{', ini)
  let n = 1
  const de = i + 1
  while (n && ++i < css.length) {
    if (css[i] === '{') n++
    else if (css[i] === '}') n--
  }
  return css.slice(de, i)
}
const tamanho = (corpo) => {
  const v = corpo?.match(/font-size:\s*([^;]+);/)?.[1].trim()
  const ref = v?.match(/^var\((--[\w-]+)\)$/)?.[1]
  return ref ? css.match(new RegExp(`${ref}:\\s*([^;]+);`))?.[1].trim() : v
}
const desktop = bloco('@media (min-width: 900px)')

describe('CF-01 H1 global em 4.25rem', () => {
  it('a regra global h1 usa clamp(2.1rem, 5.7vw, 4.25rem)', () => {
    expect(tamanho(css.match(/^h1 \{([^}]*)\}/m)?.[1])).toBe(CLAMP_H1)
  })
  it('nenhum font-size de h1 no CSS tem teto acima de 4.25rem', () => {
    const regras = [...css.matchAll(/([^{}]*\bh1\b[^{}]*)\{([^}]*)\}/g)]
    expect(regras.length).toBeGreaterThan(5)
    for (const [, sel, corpo] of regras) {
      const t = tamanho(corpo)
      if (!t) continue
      const teto = parseFloat(t.match(/,\s*([\d.]+)rem\)$/)?.[1])
      expect(teto, sel.trim()).toBeLessThanOrEqual(4.25)
    }
  })
})

describe('CF-02 H1 com tamanho próprio unificados', () => {
  for (const sel of ['.blog-topo h1', '.metodo-topo h1', '.sobre-grid h1', '.pagina h1', '.artigo-hero h1']) {
    it(`${sel} usa o mesmo clamp`, () => {
      expect(tamanho(regra(sel)), sel).toBe(CLAMP_H1)
    })
  }
})

describe('CF-03 texto do hero mais largo', () => {
  it('em desktop a coluna de texto do hero com lateral ocupa 70%', () => {
    const corpo = regra('.hero-escuro__in', desktop) ?? ''
    expect(corpo).toMatch(/grid-template-columns:\s*minmax\(0,\s*(70%)\)/)
  })
  it('o lead do hero não fica limitado abaixo de 60ch', () => {
    const corpo = regra('.hero-escuro .lead') ?? ''
    const ch = corpo.match(/max-width:\s*([\d.]+)ch/)?.[1]
    expect(ch === undefined || parseFloat(ch) >= 60).toBe(true)
    expect(css).toMatch(/\.hero-escuro \.lead[^{]*\{[^}]*max-width:\s*(none|[6-9]\d(\.\d+)?ch|\d{3}ch)/)
  })
})

describe('CF-04 imagem do hero ao fundo', () => {
  it('em desktop a lateral é absoluta, à direita, atrás do texto', () => {
    const lat = regra('.hero-escuro__lateral', desktop) ?? ''
    expect(lat).toMatch(/position:\s*absolute/)
    expect(lat).toMatch(/right:/)
    expect(lat).toMatch(/z-index:\s*0/)
  })
  it('o texto fica acima da lateral (relative + z-index maior)', () => {
    const txt = regra('.hero-escuro__texto', desktop) ?? ''
    expect(txt).toMatch(/position:\s*relative/)
    expect(parseInt(txt.match(/z-index:\s*(\d+)/)?.[1])).toBeGreaterThan(0)
  })
  it('o contêiner do hero é o referencial do posicionamento', () => {
    expect(regra('.hero-escuro__in', desktop) ?? '').toMatch(/position:\s*relative/)
  })
})

describe('CF-05 degradê de proteção do texto', () => {
  it('há um degradê da cor tinta sobre a lateral, abaixo do texto', () => {
    const scrim = regra('.hero-escuro__lateral::after', desktop) ?? ''
    expect(scrim).toMatch(/linear-gradient\(90deg/)
    expect(scrim).toMatch(/pointer-events:\s*none/)
  })
})

describe('CI-01 mobile', () => {
  it('só aplica o fundo absoluto a partir de 900px (sem regra absoluta fora da media)', () => {
    expect(desktop).not.toBe('')
    const fora = css.replace(desktop, '')
    expect(regra('.hero-escuro__lateral', fora) ?? '').not.toMatch(/position:\s*absolute/)
  })
})

describe('CI-02 hero sem lateral', () => {
  it('HeroEscuro sem slot lateral não renderiza .hero-escuro__lateral', () => {
    const w = mount(HeroEscuro, { slots: { default: '<h1>t</h1>' } })
    expect(w.find('.hero-escuro__lateral').exists()).toBe(false)
  })
  it('HeroEscuro com slot lateral renderiza a lateral', () => {
    const w = mount(HeroEscuro, { slots: { default: '<h1>t</h1>', lateral: '<img alt="x">' } })
    expect(w.find('.hero-escuro__lateral img').exists()).toBe(true)
  })
  it('o hero de artigo continua em 1 coluna no mobile', () => {
    expect(regra('.artigo-hero .hero-escuro__in', bloco('@media (max-width: 899px)')) ?? '').toMatch(
      /grid-template-columns:\s*1fr/,
    )
  })
})

describe('CF-06 hero do artigo do blog (H1 e largura)', () => {
  it('em desktop a coluna de texto do hero do artigo ocupa 70%', () => {
    expect(regra('.artigo-hero .hero-escuro__in', desktop) ?? '').toMatch(/grid-template-columns:\s*minmax\(0,\s*70%\)/)
  })
  it('nenhuma regra fora da media sobrescreve as colunas do hero do artigo em desktop', () => {
    const fora = css.replace(desktop, '').replace(bloco('@media (max-width: 899px)'), '')
    expect(regra('.artigo-hero .hero-escuro__in', fora) ?? '').not.toMatch(/grid-template-columns/)
  })
  it('o H1 do artigo não é limitado a 20ch (usa a largura da coluna)', () => {
    expect(regra('.artigo-hero h1') ?? '').not.toMatch(/max-width:\s*\d+ch/)
  })
  it('o H1 do artigo usa o tamanho global 4.25rem', () => {
    expect(tamanho(regra('.artigo-hero h1'))).toBe(CLAMP_H1)
  })
})
