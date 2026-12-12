import { describe, it, expect } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { artigos } from '../../src/content/index.js'
import { FOTO_ARTIGO, FOTO_HERO, FOTOS_DOR, FOTO_GUTO } from '../../src/data/fotos.js'

const css = readFileSync(resolve('src/assets/main.css'), 'utf-8')
const html = readFileSync(resolve('index.html'), 'utf-8')
const token = (nome) => css.match(new RegExp(`--${nome}:\\s*(#[0-9a-fA-F]{6})`))?.[1]

describe('CF-20 tokens e fontes do design', () => {
  it('index.html carrega as 4 famílias do design com display=swap e preconnect', () => {
    expect(html).toMatch(/rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/)
    expect(html).toMatch(/rel="preconnect" href="https:\/\/fonts\.gstatic\.com"/)
    for (const f of ['Archivo', 'Figtree', 'Instrument\\+Sans', 'JetBrains\\+Mono'])
      expect(html).toMatch(new RegExp(`family=${f}`))
    expect(html).toMatch(/display=swap/)
  })
  it('o logotipo (.logo-marca) usa Figtree, a fonte do logotipo oficial, e não Bricolage', () => {
    expect(css).toMatch(/--marca:\s*'Figtree'/)
    expect(css).toMatch(/\.logo-marca \{[^}]*font: 500 [^}]*var\(--marca\)/)
    expect(css + html).not.toMatch(/Bricolage/)
  })
  it('a palavra grande do rodapé (.rodape__marca) também usa Figtree, sem font-stretch', () => {
    const regra = css.match(/\.rodape__marca \{[^}]*\}/)[0]
    expect(regra).toMatch(/var\(--marca\)/)
    expect(regra).not.toMatch(/font-stretch/)
  })
  it('main.css define as cores do design e não usa mais @fontsource', () => {
    const esperado = {
      papel: '#f2efe8',
      claro: '#fbfaf7',
      tinta: '#141414',
      suave: '#5c584f',
      azul: '#0736f5',
      amarelo: '#f7c407',
    }
    for (const [k, v] of Object.entries(esperado)) expect(token(k)?.toLowerCase()).toBe(v)
    expect(css).not.toMatch(/@fontsource/)
    expect(css).toMatch(/font-stretch/)
  })
  it('a cor do tema do navegador acompanha o fundo novo', () => {
    expect(html).toMatch(/theme-color" content="#F2EFE8"/i)
  })
})

describe('CI-15 contraste dos pares do design (WCAG 1.4.3, mínimo 4,5:1)', () => {
  const lum = (hex) => {
    const c = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
  }
  const razao = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
    return (x + 0.05) / (y + 0.05)
  }
  const pares = [
    ['suave', 'papel'],
    ['suave', 'claro'],
    ['azul', 'papel'],
    ['azul', 'claro'],
    ['claro-escuro', 'tinta'],
    ['apagado', 'tinta'],
    ['amarelo', 'tinta'],
    ['papel', 'tinta'],
    ['tinta', 'amarelo'],
    ['branco', 'azul'],
    ['erro', 'branco'],
    ['erro', 'papel'],
  ]
  for (const [fg, bg] of pares) {
    it(`${fg} sobre ${bg}`, () => {
      const cor = (n) => (n === 'branco' ? '#ffffff' : token(n))
      expect(cor(fg), `token --${fg}`).toBeTruthy()
      expect(cor(bg), `token --${bg}`).toBeTruthy()
      expect(razao(cor(fg), cor(bg))).toBeGreaterThanOrEqual(4.5)
    })
  }
})

describe('CF-23 fotos e texto alternativo', () => {
  const noDisco = (src) => existsSync(resolve('public', src.replace(/^\//, '')))
  it('cada artigo tem foto existente e alt', () => {
    expect(artigos.length).toBe(7)
    for (const a of artigos) {
      const f = FOTO_ARTIGO[a.slug]
      expect(f, a.slug).toBeTruthy()
      expect(noDisco(f.src), f.src).toBe(true)
      expect(f.alt.length).toBeGreaterThan(8)
    }
  })
  it('hero, guto e frases de dor apontam para arquivos que existem', () => {
    expect(FOTOS_DOR).toHaveLength(6)
    for (const f of [FOTO_GUTO, ...Object.values(FOTO_HERO), ...FOTOS_DOR]) expect(noDisco(f.src), f.src).toBe(true)
    expect(FOTO_GUTO.alt).toMatch(/Guto Oliveira/)
    for (const d of FOTOS_DOR) expect(d.frase).toMatch(/^"/)
  })
  it('as fotos do hero têm alt (são conteúdo, não decoração)', () => {
    for (const f of Object.values(FOTO_HERO)) expect(f.alt.length).toBeGreaterThan(8)
  })
})
