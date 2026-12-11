import { describe, it, expect } from 'vitest'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { LARGURAS, larguras, caminhoVariante, srcsetDe } from '../src/lib/imagens.js'
import manifesto from '../src/data/imagens.json'
import { FOTO_GUTO, FOTO_HERO, FOTO_FUNDO, FOTO_ARTIGO, FOTOS_DOR } from '../src/data/fotos.js'

const fotosEmDisco = (dir = 'public/fotos', base = '/fotos') =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    if (statSync(p).isDirectory()) return fotosEmDisco(p, `${base}/${f}`)
    return /\.(jpe?g|png|webp)$/i.test(f) ? [`${base}/${f}`] : []
  })

describe('lib/imagens (CF-04)', () => {
  it('larguras padrão são 480, 960, 1440 e 1920', () => {
    expect(LARGURAS).toEqual([480, 960, 1440, 1920])
  })
  it('não amplia: só larguras até a original, e a original entra se for menor que a maior', () => {
    expect(larguras(1200)).toEqual([480, 960, 1200])
    expect(larguras(3000)).toEqual([480, 960, 1440, 1920])
    expect(larguras(300)).toEqual([300])
  })
  it('caminho da variante preserva a pasta e troca a extensão', () => {
    expect(caminhoVariante('/fotos/dor/a b.jpg', 960, 'avif')).toBe('/_img/fotos/dor/a b-960.avif')
  })
  it('srcset lista cada largura com o descritor w', () => {
    expect(srcsetDe('/fotos/06.jpg', 1000, 'webp', (c) => c)).toBe(
      '/_img/fotos/06-480.webp 480w, /_img/fotos/06-960.webp 960w, /_img/fotos/06-1000.webp 1000w',
    )
  })
})

describe('manifesto de imagens (CI-03)', () => {
  it('toda foto de public/fotos está no manifesto com largura e altura', () => {
    for (const f of fotosEmDisco()) {
      expect(manifesto[f], f).toBeDefined()
      expect(manifesto[f].w).toBeGreaterThan(0)
      expect(manifesto[f].h).toBeGreaterThan(0)
    }
  })
  it('o manifesto não cita foto que não existe em disco', () => {
    const disco = new Set(fotosEmDisco())
    for (const f of Object.keys(manifesto)) expect(disco.has(f), f).toBe(true)
  })
  it('toda foto citada nos dados do site existe no manifesto', () => {
    const citadas = [
      FOTO_GUTO.src,
      ...Object.values(FOTO_HERO).map((f) => f.src),
      ...Object.values(FOTO_FUNDO),
      ...Object.values(FOTO_ARTIGO).map((f) => f.src),
      ...FOTOS_DOR.map((f) => f.src),
    ]
    for (const c of citadas) expect(manifesto[c], c).toBeDefined()
  })
})
