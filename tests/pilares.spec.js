import { describe, it, expect } from 'vitest'
import { PILARES, pilaresComArtigos, artigosDoPilar, relacionados } from '../src/data/pilares.js'

const arts = [
  { slug: 'a', pilar: 'agenda', data: '2026-12-08' },
  { slug: 'b', pilar: 'agenda', data: '2026-12-07' },
  { slug: 'c', pilar: 'agenda', data: '2026-12-06' },
  { slug: 'd', pilar: 'agenda', data: '2026-12-05' },
  { slug: 'e', pilar: 'cliente-certo-e-preco', data: '2026-12-04' },
]

describe('pilares (CF-06, CI-08)', () => {
  it('são 6, cada um com slug, nome e descrição', () => {
    expect(PILARES).toHaveLength(6)
    for (const p of PILARES)
      expect(p).toMatchObject({ slug: expect.any(String), nome: expect.any(String), descricao: expect.any(String) })
  })
  it('só mostra pilares que têm artigo', () => {
    expect(pilaresComArtigos(arts).map((p) => p.slug)).toEqual(['agenda', 'cliente-certo-e-preco'])
  })
  it('artigosDoPilar ordena do mais novo para o mais antigo', () => {
    expect(artigosDoPilar(arts, 'agenda').map((a) => a.slug)).toEqual(['a', 'b', 'c', 'd'])
  })
  it('relacionados: 3 do mesmo pilar, sem o próprio', () => {
    expect(relacionados(arts, arts[0]).map((a) => a.slug)).toEqual(['b', 'c', 'd'])
  })
  it('relacionados completa com outros pilares quando faltam', () => {
    expect(relacionados(arts, arts[4]).map((a) => a.slug)).toEqual(['a', 'b', 'c'])
  })
  it('pilar inexistente devolve lista vazia', () => {
    expect(artigosDoPilar(arts, 'nao-existe')).toEqual([])
  })
})
