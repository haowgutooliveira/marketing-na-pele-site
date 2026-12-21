import { describe, it, expect } from 'vitest'
import { montarUrl, schemaArtigo, schemaFaq, schemaBreadcrumb, schemaOrganizacao } from '../src/lib/seo.js'

const cfg = { site: 'https://haowgutooliveira.github.io', base: '/marketing-na-pele-site' }
const artigo = { titulo: 'T', resumo: 'R', data: '2026-12-08', slug: 's', faq: [{ pergunta: 'P?', resposta: 'A.' }] }

describe('SEO (CF-13)', () => {
  it('canonical é absoluto, com barra final e sem query', () => {
    expect(montarUrl(cfg, '/')).toBe('https://haowgutooliveira.github.io/marketing-na-pele-site/')
    expect(montarUrl(cfg, '/raio-x')).toBe('https://haowgutooliveira.github.io/marketing-na-pele-site/raio-x/')
    expect(montarUrl(cfg, '/raio-x?de=abc')).toBe('https://haowgutooliveira.github.io/marketing-na-pele-site/raio-x/')
  })
  it('Article traz título, data, autor e URL', () => {
    const j = schemaArtigo(artigo, cfg)
    expect(j['@type']).toBe('Article')
    expect(j.headline).toBe('T')
    expect(j.datePublished).toBe('2026-12-08')
    expect(j.author.name).toBe('Guto Oliveira')
    expect(j.mainEntityOfPage).toBe('https://haowgutooliveira.github.io/marketing-na-pele-site/blog/s/')
  })
  it('FAQPage espelha as perguntas', () => {
    const j = schemaFaq(artigo.faq)
    expect(j['@type']).toBe('FAQPage')
    expect(j.mainEntity[0]).toMatchObject({ '@type': 'Question', name: 'P?', acceptedAnswer: { text: 'A.' } })
  })
  it('FAQ vazio não gera schema', () => expect(schemaFaq([])).toBeNull())
  it('BreadcrumbList numera as posições', () => {
    const j = schemaBreadcrumb(
      [
        { texto: 'Blog', caminho: '/blog' },
        { texto: 'Artigo', caminho: '/blog/s' },
      ],
      cfg,
    )
    expect(j.itemListElement.map((i) => i.position)).toEqual([1, 2])
    expect(j.itemListElement[0].item).toBe('https://haowgutooliveira.github.io/marketing-na-pele-site/blog/')
  })
  it('Organization identifica a marca e o Instagram', () => {
    const j = schemaOrganizacao(cfg)
    expect(j.name).toBe('Marketing na Pele')
    expect(j.sameAs).toContain('https://instagram.com/mktnapele')
  })
})

describe('tags de compartilhamento (Open Graph e Twitter)', () => {
  const meta = (h, k, v = 'property') => h.meta.find((m) => m[v === 'property' ? 'property' : 'name'] === k)?.content
  it('toda página leva og:image absoluta (1200x630) e twitter:card grande', async () => {
    const { montarHead } = await import('../src/composables/useSeo.js')
    const h = montarHead({ titulo: 'T', descricao: 'D', caminho: '/blog' })
    expect(meta(h, 'og:image')).toMatch(/^https:\/\/.+\/og\/padrao\.jpg$/)
    expect(meta(h, 'og:image:width')).toBe('1200')
    expect(meta(h, 'og:image:height')).toBe('630')
    expect(meta(h, 'twitter:card', 'name')).toBe('summary_large_image')
    expect(meta(h, 'twitter:image', 'name')).toBe(meta(h, 'og:image'))
  })
  it('artigo usa a imagem própria, o alt da capa e a data de publicação', async () => {
    const { montarHead } = await import('../src/composables/useSeo.js')
    const h = montarHead({
      titulo: 'T',
      descricao: 'D',
      tipo: 'article',
      imagem: 'faturamento-tatuador',
      imagemAlt: 'Capa',
      publicadoEm: '2026-12-10',
    })
    expect(meta(h, 'og:image')).toMatch(/\/og\/faturamento-tatuador\.jpg$/)
    expect(meta(h, 'og:image:alt')).toBe('Capa')
    expect(meta(h, 'article:published_time')).toBe('2026-12-10')
  })
  it('toda foto de artigo tem imagem de compartilhamento na lista do gerador', async () => {
    const { fontesOg } = await import('../scripts/og.js')
    const { FOTO_ARTIGO } = await import('../src/data/fotos.js')
    expect(Object.keys(fontesOg())).toEqual(expect.arrayContaining(['padrao', ...Object.keys(FOTO_ARTIGO)]))
  })
})
