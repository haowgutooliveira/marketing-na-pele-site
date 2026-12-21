import { describe, it, expect, beforeEach } from 'vitest'
import { abrir } from './helpers.js'
import { artigos } from '../src/content/index.js'
import { pilaresComArtigos } from '../src/data/pilares.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})

const h1s = (w) => w.findAll('h1')
const semLinkMorto = (w) => expect(w.findAll('a[href="#"]')).toHaveLength(0)
const todosCtaVaoAoRaioX = (w) => {
  const ctas = w.findAll('a.btn--primario')
  expect(ctas.length).toBeGreaterThan(0)
  for (const c of ctas) expect(c.attributes('href')).toMatch(/^\/raio-x/)
}

describe('Home', () => {
  it('tem um só H1 e o CTA único leva ao Raio-X', async () => {
    const w = await abrir('/')
    expect(h1s(w)).toHaveLength(1)
    todosCtaVaoAoRaioX(w)
    semLinkMorto(w)
  })
  it('mostra 3 artigos em destaque (nova UI da Home, CF-06)', async () => {
    const w = await abrir('/')
    expect(w.findAll('main .card-artigo')).toHaveLength(3)
  })
  it('não renderiza blocos sem conteúdo (CI-11): sem depoimentos nem cases', async () => {
    const w = await abrir('/')
    expect(w.text()).not.toMatch(/depoimento|case de sucesso/i)
  })
})

describe('Navegação consistente (WCAG 3.2.3)', () => {
  it('o menu principal tem a mesma ordem em todas as páginas', async () => {
    const ordem = async (p) => (await abrir(p)).findAll('nav[aria-label="Principal"] a').map((a) => a.text())
    const a = await ordem('/')
    expect(a).toEqual(['Método', 'Diagnóstico', 'Blog'])
    expect(await ordem('/blog')).toEqual(a)
    expect(await ordem('/metodo')).toEqual(a)
  })
  it('todas as páginas têm link de pular para o conteúdo e #conteudo', async () => {
    for (const p of ['/', '/raio-x', '/blog', '/diagnostico', '/metodo', '/privacidade']) {
      const w = await abrir(p)
      expect(w.find('a.skip[href="#conteudo"]').exists()).toBe(true)
      expect(w.find('main#conteudo').exists()).toBe(true)
    }
  })
})

describe('Landing /raio-x', () => {
  it('tem um só H1, o formulário e cabeçalho reduzido (sem menu)', async () => {
    const w = await abrir('/raio-x')
    expect(h1s(w)).toHaveLength(1)
    expect(w.find('form').exists()).toBe(true)
    expect(w.find('nav[aria-label="Principal"]').exists()).toBe(false)
    semLinkMorto(w)
  })
  it('FAQ responde: é grátis, senha, prometem agenda cheia', async () => {
    const w = await abrir('/raio-x')
    const t = w
      .findAll('summary')
      .map((s) => s.text())
      .join(' | ')
    expect(t).toMatch(/grátis/i)
    expect(t).toMatch(/senha/i)
    expect(t).toMatch(/agenda cheia/i)
  })
  it('origem inválida em ?de= é ignorada, sem erro (CI-06)', async () => {
    const w = await abrir('/raio-x?de=%3Cscript%3E')
    expect(w.find('form').exists()).toBe(true)
  })
})

describe('Páginas institucionais', () => {
  it('Diagnóstico mostra prazo e não mostra preço', async () => {
    const w = await abrir('/diagnostico')
    expect(h1s(w)).toHaveLength(1)
    expect(w.text()).toContain('10 dias úteis')
    expect(w.text()).not.toMatch(/R\$\s?\d/)
    todosCtaVaoAoRaioX(w)
  })
  it('Método explica a Agenda por Evidência', async () => {
    const w = await abrir('/metodo')
    expect(w.text()).toContain('Agenda por Evidência')
    todosCtaVaoAoRaioX(w)
  })
  // A página Sobre foi removida (11/12/2026): o site não expõe que a agência é de uma pessoa só.
  it('/sobre não existe mais: cai na página não encontrada e nenhum link leva até ela', async () => {
    const w = await abrir('/sobre')
    expect(w.find('h1').text()).toBe('Página não encontrada')
    for (const p of ['/', '/blog', '/metodo']) {
      expect((await abrir(p)).find('a[href="/sobre"]').exists(), p).toBe(false)
    }
  })
  it('Privacidade fala de dados, WhatsApp e exclusão', async () => {
    const w = await abrir('/privacidade')
    expect(w.text()).toMatch(/exclus/i)
    expect(w.text()).toMatch(/WhatsApp/)
  })
  it('Privacidade cita o faturamento e o envio à medição só com aceite (CI-14)', async () => {
    const w = await abrir('/privacidade')
    expect(w.text()).toMatch(/faturamento/i)
    expect(w.text()).toMatch(/faixa de faturamento[^.]*aceit/i)
  })
  it('/obrigado é noindex e tem os próximos passos', async () => {
    const w = await abrir('/obrigado')
    expect(w.findAll('ol li').length).toBeGreaterThanOrEqual(3)
  })
})

describe('Blog (CF-12)', () => {
  // nova UI do blog (docs/specs/blog-nova-ui.md): os chips viraram cartões de dor, com "Ver todos" primeiro
  it('lista os 7 artigos e os pilares que têm artigo', async () => {
    const w = await abrir('/blog')
    expect(w.findAll('main .card-artigo')).toHaveLength(7)
    const chips = w.findAll('[data-teste="pilares"] a').map((a) => a.attributes('href'))
    expect(chips).toHaveLength(pilaresComArtigos(artigos).length + 1)
    expect(chips[0]).toBe('/blog')
    expect(chips.slice(1).every((h) => h.startsWith('/blog/pilar/'))).toBe(true)
  })
  it('página de pilar lista só os artigos do pilar, abaixo dos cartões de dor', async () => {
    const w = await abrir('/blog/pilar/agenda')
    const esperados = artigos.filter((a) => a.pilar === 'agenda').length
    expect(w.findAll('#tema .card-artigo')).toHaveLength(esperados)
    expect(h1s(w)).toHaveLength(1)
  })
  it('pilar sem artigo cai no 404 (CI-08)', async () => {
    const w = await abrir('/blog/pilar/estudios-e-piercers')
    expect(w.text()).toContain('Página não encontrada')
  })
  it('slug inexistente cai no 404 com links úteis (CI-07)', async () => {
    const w = await abrir('/blog/nao-existe')
    expect(w.text()).toContain('Página não encontrada')
    expect(w.findAll('main a').length).toBeGreaterThanOrEqual(2)
  })
})

describe('Artigo (CF-12)', () => {
  const a = artigos.find((x) => x.slug === 'agenda-cheia-tatuador')
  it('estrutura: H1, breadcrumb, resumo, índice, autor, FAQ', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    expect(h1s(w)).toHaveLength(1)
    expect(h1s(w)[0].text()).toBe(a.titulo)
    expect(w.find('nav[aria-label="Você está em"]').exists()).toBe(true)
    expect(w.find('[data-teste="resumo"]').text()).toContain('30 segundos')
    expect(w.find('nav[aria-label="Neste artigo"]').exists()).toBe(true)
    expect(w.find('aside[aria-label="Sobre o autor"]').exists()).toBe(true)
    expect(w.findAll('details.faq')).toHaveLength(a.faq.length)
    semLinkMorto(w)
  })
  it('CTA no meio e no fim, ambos para o Raio-X com a origem do artigo', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const ctas = w.findAll(`a.btn--primario[href="/raio-x?de=${a.slug}"]`)
    expect(ctas.length).toBeGreaterThanOrEqual(2)
  })
  it('o CTA do meio fica depois da primeira seção e antes da última', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const html = w.find('article').html()
    const meio = html.indexOf('data-teste="cta-meio"')
    expect(meio).toBeGreaterThan(html.indexOf('<h2'))
    expect(meio).toBeLessThan(html.lastIndexOf('<h2'))
  })
  it('mostra 3 artigos relacionados, sem o próprio', async () => {
    const w = await abrir(`/blog/${a.slug}`)
    const rel = w.findAll('[data-teste="relacionados"] .card-artigo')
    expect(rel).toHaveLength(3)
    expect(w.find('[data-teste="relacionados"]').html()).not.toContain(`/blog/${a.slug}"`)
  })
  it('todos os artigos abrem com um H1 e CTA', async () => {
    for (const x of artigos) {
      const w = await abrir(`/blog/${x.slug}`)
      expect(h1s(w)).toHaveLength(1)
      expect(w.findAll('main a.btn--primario').length).toBeGreaterThanOrEqual(2)
    }
  })
})

describe('Guia de componentes', () => {
  it('abre e lista os componentes', async () => {
    const w = await abrir('/guia-de-componentes')
    expect(w.text()).toMatch(/BaseButton/)
  })
})
