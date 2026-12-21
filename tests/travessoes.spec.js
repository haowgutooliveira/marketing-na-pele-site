// Sem travessão (—) em nenhum texto publicado: artigos do blog, copy das páginas e textos dos componentes.
// Comentários de código e testes ficam de fora (não chegam ao leitor).
import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const DASH = '—'

function arquivos(dir, exts) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    if (statSync(p).isDirectory()) return n === '__tests__' ? [] : arquivos(p, exts)
    return exts.some((e) => n.endsWith(e)) ? [p] : []
  })
}

describe('Sem travessão em textos publicados', () => {
  it('nenhum artigo do blog usa travessão', () => {
    const sujos = arquivos('src/content/blog', ['.md']).filter((p) => readFileSync(p, 'utf8').includes(DASH))
    expect(sujos).toEqual([])
  })
  it('nenhuma página (copy em JSON) usa travessão', () => {
    const sujos = arquivos('src/content/paginas', ['.json']).filter((p) => readFileSync(p, 'utf8').includes(DASH))
    expect(sujos).toEqual([])
  })
  it('nenhum texto visível de componente usa travessão (fora de comentários)', () => {
    const sujos = arquivos('src/components', ['.vue']).filter((p) =>
      readFileSync(p, 'utf8')
        .split('\n')
        .some((l) => l.includes(DASH) && !/^\s*(\/\/|\*|<!--)/.test(l)),
    )
    expect(sujos).toEqual([])
  })
  it('o guarda reconhece o travessão', () => {
    expect(`x ${DASH} y`.includes(DASH)).toBe(true)
  })
})
