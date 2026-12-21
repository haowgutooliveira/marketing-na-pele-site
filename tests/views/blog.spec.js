// Nova UI do /blog, das páginas de tema e do artigo (spec docs/specs/blog-nova-ui.md, CF-04 a CF-08, CI-02, CI-03).
import { describe, it, expect, beforeEach } from 'vitest'
import axe from 'axe-core'
import { abrir } from '../helpers.js'
import { artigos } from '../../src/content/index.js'
import { PILARES, pilaresComArtigos, artigosDoPilar, dorDoPilar } from '../../src/data/pilares.js'
import { negocio } from '../../src/data/negocio.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})
const antes = (a, b) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
const maisNovo = [...artigos].sort((a, b) => String(b.data).localeCompare(String(a.data)))[0]

describe('CF-04 /blog', () => {
  it('hero com H1 de promessa ("cliente certo.") e o artigo mais recente com selo', async () => {
    const w = await abrir('/blog')
    const h1 = w.findAll('h1')
    expect(h1).toHaveLength(1)
    expect(h1[0].text()).toContain('cliente certo.')
    const card = w.find('.modulo-stage .card-artigo')
    expect(card.find('.card-artigo__selo').text()).toBe('Mais recente')
    expect(card.find('a').attributes('href')).toBe(`/blog/${maisNovo.slug}`)
    expect(w.find('.modulo-stage a[href$="#dores"]').exists()).toBe(true)
  })
  it('cartões de dor: "Ver todos" (atual) e um por tema com artigo, levando à página do tema', async () => {
    const w = await abrir('/blog')
    const nav = w.find('#dores nav[data-teste="pilares"]')
    const links = nav.findAll('a')
    const temas = pilaresComArtigos(artigos)
    expect(links.map((a) => a.attributes('href'))).toEqual(['/blog', ...temas.map((p) => `/blog/pilar/${p.slug}`)])
    expect(links[0].attributes('aria-current')).toBe('page')
    expect(links.slice(1).every((a) => a.attributes('aria-current') === undefined)).toBe(true)
    expect(links[1].text()).toContain(dorDoPilar(temas[0]))
    expect(links[1].text()).toContain(`${artigosDoPilar(artigos, temas[0].slug).length} artigo`)
  })
  it('todos os artigos aparecem (1 no hero + os demais na lista)', async () => {
    const w = await abrir('/blog')
    expect(w.findAll('main .card-artigo')).toHaveLength(artigos.length)
    expect(w.findAll('.blog-lista .card-artigo')).toHaveLength(artigos.length - 1)
  })
  it('faixa azul depois da lista: rótulo, o que o Raio-X entrega, a nota do prazo e posicao blog-lista', async () => {
    const w = await abrir('/blog')
    const banner = w.find('[data-teste="cta-lista"]')
    expect(antes([...document.querySelectorAll('.blog-lista .card-artigo')].at(-1), banner.element)).toBe(true)
    expect(banner.find('.rotulo').text()).toBe('Do artigo para o seu perfil')
    const itens = banner.findAll('.banner-cta__itens li').map((l) => l.text())
    expect(itens).toEqual(['3 achados sobre o seu perfil', '20 minutos de conversa sobre eles'])
    expect(banner.find('.banner-cta__nota').text()).toBe(
      `Gratuito. Análise individual. Resposta em até ${negocio.prazoRaioX}.`,
    )
    await banner.find('a').trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'blog-lista', origem: '' })
  })
  it('termina com o convite ao método (/metodo)', async () => {
    const w = await abrir('/blog')
    const fim = w.find('.cta-final')
    expect(fim.text()).toContain('Agenda por Evidência')
    expect(fim.find('a').attributes('href')).toBe('/metodo')
  })
})

describe('CF-05 /blog/pilar/:pilar (filtro dentro da página)', () => {
  it('hero continua o padrão (H1 de promessa e o artigo mais recente do blog todo)', async () => {
    const w = await abrir('/blog/pilar/agenda')
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('h1').text()).toContain('cliente certo.')
    const card = w.find('.modulo-stage .card-artigo')
    expect(card.find('.card-artigo__selo').text()).toBe('Mais recente')
    expect(card.find('a').attributes('href')).toBe(`/blog/${maisNovo.slug}`)
  })
  it('o conteúdo do tema vem abaixo dos cartões de dor: nome, último artigo do tema com selo e os demais', async () => {
    const w = await abrir('/blog/pilar/agenda')
    const pilar = PILARES.find((p) => p.slug === 'agenda')
    const doTema = artigosDoPilar(artigos, 'agenda')
    const bloco = w.find('#tema')
    expect(bloco.exists()).toBe(true)
    expect(antes(w.find('nav[data-teste="pilares"]').element, bloco.element)).toBe(true)
    expect(bloco.find('[aria-live="polite"] h2').text()).toBe(pilar.nome)
    const cards = bloco.findAll('.card-artigo')
    expect(cards).toHaveLength(doTema.length)
    expect(cards[0].find('.card-artigo__selo').text()).toBe('Mais recente do tema')
    expect(cards[0].find('a').attributes('href')).toBe(`/blog/${doTema[0].slug}`)
    const atual = w.findAll('nav[data-teste="pilares"] a').filter((a) => a.attributes('aria-current') === 'page')
    expect(atual.map((a) => a.attributes('href'))).toEqual(['/blog/pilar/agenda'])
    expect(w.find('[data-teste="cta-lista"]').exists()).toBe(true)
  })
  it('em /blog não há bloco de tema e a lista mostra os demais artigos', async () => {
    const w = await abrir('/blog')
    expect(w.find('#tema').exists()).toBe(false)
    expect(w.findAll('.blog-lista .card-artigo')).toHaveLength(artigos.length - 1)
  })
  it('/blog e o tema usam o mesmo componente (a página não é refeita ao filtrar)', async () => {
    const { routes } = await import('../../src/router/routes.js')
    const a = routes.find((r) => r.path === '/blog').component
    const b = routes.find((r) => r.path === '/blog/pilar/:pilar').component
    expect(b).toBe(a)
  })
  it('tema sem artigo continua 404', async () => {
    const w = await abrir('/blog/pilar/estudios-e-piercers')
    expect(w.text()).toMatch(/não encontrada/i)
  })
})

describe('CI-02 frase da dor', () => {
  it('tema com `dor` usa a frase; sem `dor`, o nome do tema', () => {
    expect(dorDoPilar({ nome: 'Tema', dor: 'Dói.' })).toBe('Dói.')
    expect(dorDoPilar({ nome: 'Tema' })).toBe('Tema')
  })
  it('todos os temas com artigo têm frase de dor própria', () => {
    expect(pilaresComArtigos(artigos).every((p) => p.dor)).toBe(true)
  })
})

describe('CF-06 artigo: hero e coluna lateral', () => {
  const a = artigos.find((x) => x.slug === 'agenda-cheia-tatuador')
  it('trilha "Blog / tema" sem repetir o título, e a capa com alt no hero', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const trilha = w.find('.artigo-hero nav[aria-label="Você está em"]')
    expect(trilha.findAll('a').map((x) => x.attributes('href'))).toEqual(['/blog', '/blog/pilar/agenda'])
    expect(trilha.text()).not.toContain(a.titulo)
    expect(w.find('.artigo-hero .hero-escuro__lateral img').attributes('alt').length).toBeGreaterThan(8)
    expect(w.find('.artigo-meta').text()).toContain(`${a.minutos} min de leitura`)
  })
  it('lateral com barra de leitura em 0%, sumário e o convite do topo (topo-artigo)', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const lateral = w.find('.artigo-lateral')
    expect(lateral.find('[role="progressbar"]').attributes('aria-valuenow')).toBe('0')
    expect(lateral.find('nav[aria-label="Neste artigo"]').exists()).toBe(true)
    const topo = lateral.find('[data-teste="cta-topo"] a')
    expect(topo.attributes('href')).toBe(`/raio-x?de=${a.slug}`)
    await topo.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'topo-artigo', origem: a.slug })
  })
})

describe('CF-07 artigo: meio e fim', () => {
  const a = artigos.find((x) => x.slug === 'agenda-cheia-tatuador')
  it('faixa do meio com "Pausa rápida", título e botão do tema e os 3 itens', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const meio = w.find('[data-teste="cta-meio"]')
    expect(meio.find('.rotulo').text()).toBe('Pausa rápida')
    expect(meio.find('.banner-cta__titulo').text()).toBe('A agenda oscila. O seu perfil pode estar explicando por quê.')
    expect(meio.find('a').text()).toBe('Ver o que o meu perfil comunica')
    expect(meio.findAll('.banner-cta__itens li')).toHaveLength(3)
  })
  it('"Depois da leitura": 4 passos, "Você está aqui" no 1º e o botão com a origem (fim)', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const fim = w.find('[data-teste="cta-fim"]')
    const passos = fim.findAll('.linha-passos__item')
    expect(passos).toHaveLength(4)
    expect(passos[0].classes()).toContain('linha-passos__item--aqui')
    expect(passos.map((p) => p.find('h3').text())).toEqual([
      'Ler e entender',
      'Raio-X do Posicionamento',
      'Diagnóstico de Território',
      'Agenda por Evidência',
    ])
    const btn = fim.find('a.btn--primario')
    expect(btn.attributes('href')).toBe(`/raio-x?de=${a.slug}`)
    await btn.trigger('click')
    expect(window.dataLayer).toContainEqual({ event: 'clique_cta', posicao: 'fim', origem: a.slug })
    expect(w.text()).not.toContain('diagnóstico geral')
  })
})

describe('CF-08 relacionados', () => {
  it('"Continue no mesmo tema", 3 cards sem o próprio e link para o tema', async () => {
    const a = artigos.find((x) => x.slug === 'agenda-cheia-tatuador')
    const w = await abrir(`/blog/${a.slug}`)
    const rel = w.find('[data-teste="relacionados"]')
    expect(rel.find('h2').text()).toBe('Continue no mesmo tema')
    expect(rel.findAll('.card-artigo')).toHaveLength(3)
    expect(rel.html()).not.toContain(`/blog/${a.slug}"`)
    expect(rel.find('a[href="/blog/pilar/agenda"]').text()).toContain('Agenda cheia e previsível')
  })
})

describe('CI-03 acessibilidade', () => {
  for (const r of ['/blog', '/blog/pilar/agenda', '/blog/agenda-cheia-tatuador']) {
    it(`${r} sem violações (axe)`, async () => {
      await abrir(r)
      const res = await axe.run(document.body, {
        rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
      })
      expect(res.violations.map((v) => v.id)).toEqual([])
    })
  }
})
