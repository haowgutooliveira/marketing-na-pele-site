import { describe, it, expect } from 'vitest'
import { PILARES, pilaresComArtigos, artigosDoPilar, relacionados, ctaDoPilar } from '../src/data/pilares.js'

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

describe('ctaDoPilar (Raio-X do Posicionamento: CF-06, CI-02)', () => {
  it('agenda usa o título e o botão da tabela da spec', () => {
    expect(ctaDoPilar('agenda')).toEqual({
      titulo: 'A agenda oscila. O seu perfil pode estar explicando por quê.',
      botao: 'Ver o que o meu perfil comunica',
    })
  })
  it('os 4 pilares com copy própria têm título e botão próprios', () => {
    const fallback = ctaDoPilar('')
    for (const p of ['agenda', 'cliente-certo-e-preco', 'instagram-que-converte', 'autoridade-e-posicionamento']) {
      expect(ctaDoPilar(p).titulo).not.toBe(fallback.titulo)
      expect(ctaDoPilar(p).botao).not.toBe(fallback.botao)
    }
  })
  it('pilar sem copy (estúdios, anúncios) ou sem pilar usa o fallback, sem undefined', () => {
    const fallback = { titulo: 'Quer ver isso no seu perfil?', botao: 'Pedir meu Raio-X do Posicionamento' }
    for (const p of ['estudios-e-piercers', 'anuncios-e-agencia', undefined, 'inexistente']) {
      expect(ctaDoPilar(p)).toEqual(fallback)
    }
  })
})
