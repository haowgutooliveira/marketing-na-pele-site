import { describe, it, expect, beforeEach } from 'vitest'
import { abrir } from '../helpers.js'
import { artigos } from '../../src/content/index.js'

beforeEach(() => {
  document.body.innerHTML = ''
  window.dataLayer = []
})
const ROTAS = [
  '/',
  '/raio-x',
  '/blog',
  '/metodo',
  '/diagnostico',
  '/privacidade',
  '/obrigado',
  '/guia-de-componentes',
  '/nao-existe',
  `/blog/${artigos[0].slug}`,
  '/blog/pilar/agenda',
]

describe('CF-22 cabeçalho e rodapé', () => {
  it('rodapé mantém os navs nomeados e a palavra grande é decorativa', async () => {
    const w = await abrir('/')
    expect(w.find('footer nav[aria-label="Temas do blog"]').exists()).toBe(true)
    expect(w.find('footer nav[aria-label^="Rodap"]').exists()).toBe(true)
    expect(w.find('footer .rodape__marca').attributes('aria-hidden')).toBe('true')
  })
  it('rodapé tem o logotipo (ícone + nome) acima do h2 e da descrição', async () => {
    const w = await abrir('/')
    const logo = w.find('footer .rodape__logo')
    expect(logo.exists()).toBe(true)
    expect(logo.find('img').exists()).toBe(true)
    expect(logo.find('span').text()).toBe('Marketing na Pele')
    expect(logo.attributes('aria-hidden')).toBe('true')
    const bloco = logo.element.parentElement
    expect([...bloco.children].map((e) => e.tagName)).toEqual(['DIV', 'H2', 'P'])
  })
  it('CTA do topo leva ao Raio-X', async () => {
    const w = await abrir('/blog')
    expect(w.find('header a.btn--primario').attributes('href')).toBe('/raio-x')
  })
})

describe('CF-25 Home', () => {
  // Layout do template (decisão de 11/12/2026): o Stage substitui o hero com pilha de polaroides e a palavra "NA PELE".
  // Nova UI da Home (docs/specs/home-nova-ui.md): dores em 4 cards e o caminho em 3 passos no lugar do mural e do método.
  it('Stage do template, 4 cards de dor, caminho em 3 passos e FAQ', async () => {
    const w = await abrir('/')
    expect(w.find('main .modulo-stage h1').text()).toBe(
      'Agenda Cheia e Previsível com o Cliente que Paga o que o Seu Trabalho Vale.',
    )
    expect(w.find('main .modulo-stage a.btn--secundario').attributes('href')).toBe('/metodo')
    expect(w.find('main .modulo-stage h1 .traco').text()).toBe('Paga o que o Seu Trabalho Vale.')
    expect(w.findAll('.cards-dor__card')).toHaveLength(4)
    expect(w.findAll('.cards-caminho__passo')).toHaveLength(3)
    expect(w.findAll('summary').length).toBeGreaterThanOrEqual(5)
  })
})

describe('CF-26 Blog e Pilar', () => {
  // nova UI do blog (docs/specs/blog-nova-ui.md): H1 de promessa e o mais recente no hero
  it('H1 do blog, mais recente no hero + cards, todos os 7 artigos e CTA da lista', async () => {
    const w = await abrir('/blog')
    expect(w.find('h1').text()).toContain('cliente certo.')
    expect(w.find('.modulo-stage .card-artigo__selo').exists()).toBe(true)
    expect(w.findAll('main .card-artigo')).toHaveLength(artigos.length)
    expect(w.find('.banner-cta a').attributes('href')).toMatch(/^\/raio-x/)
  })
  it('pilar sem artigo continua 404', async () => {
    const w = await abrir('/blog/pilar/estudios-e-piercers')
    expect(w.text()).toMatch(/não encontrada/i)
  })
})

describe('CF-27 Artigo', () => {
  it('hero escuro com trilha, H1 e autor; capa com alt; resumo; TOC; dois CTAs com origem; autor com foto; 3 relacionados', async () => {
    const a = artigos[0]
    const w = await abrir(`/blog/${a.slug}`)
    expect(w.findAll('h1')).toHaveLength(1)
    expect(w.find('.artigo-hero nav[aria-label]').exists()).toBe(true)
    expect(w.find('.artigo-hero .hero-escuro__lateral img').attributes('alt').length).toBeGreaterThan(8)
    expect(w.find('[data-teste="resumo"]').text()).toContain('Resumo em 30 segundos')
    expect(w.find('.toc').exists()).toBe(true)
    const ctas = w.findAll('.banner-cta a, [data-teste="cta-fim"] a.btn--primario')
    expect(ctas.length).toBe(2)
    for (const c of ctas) expect(c.attributes('href')).toBe(`/raio-x?de=${a.slug}`)
    expect(w.find('aside[aria-label="Sobre o autor"] img').exists()).toBe(true)
    expect(w.findAll('[data-teste="relacionados"] .card-artigo')).toHaveLength(3)
  })
})

describe('CF-28 Raio-X', () => {
  it('hero com âncora para o formulário, etapas, coluna "O que você recebe" e FAQ', async () => {
    const w = await abrir('/raio-x')
    expect(w.find('.hero-escuro a[href="#form-raiox"]').exists()).toBe(true)
    expect(w.find('#form-raiox form').exists()).toBe(true)
    expect(w.find('#form-raiox [role="progressbar"]').exists()).toBe(true)
    expect(w.findAll('.cards-entrega article')).toHaveLength(4)
    expect(w.findAll('summary').length).toBeGreaterThanOrEqual(5)
  })
})

describe('CF-29 a CF-31 Método, Diagnóstico e Sobre', () => {
  // Nova UI da /metodo (docs/specs/metodo-nova-ui.md): 3 fases com "Você recebe" e a jornada em 6 abas.
  it('Método: 3 fases e jornada de 6 etapas', async () => {
    const w = await abrir('/metodo')
    expect(w.find('h1').text()).toBe('Agenda por Evidência')
    expect(w.findAll('.secao-fases .cards-entrega__item')).toHaveLength(3)
    expect(w.findAll('.secao-jornada [role="tab"]')).toHaveLength(6)
  })
  it('Diagnóstico: valor só na conversa do Raio-X, sem preço', async () => {
    const w = await abrir('/diagnostico')
    expect(w.text()).toMatch(/valor é informado na conversa do Raio-X/i)
    expect(w.text()).not.toMatch(/R\$\s?\d/)
  })
})

describe('CF-32 telas herdeiras', () => {
  it('Privacidade informa o Google Fonts e o envio do IP', async () => {
    const w = await abrir('/privacidade')
    expect(w.text()).toMatch(/Google Fonts/)
    expect(w.text()).toMatch(/endereço IP/)
  })
})

describe('CI-17 nenhuma imagem sem alt em nenhuma tela', () => {
  for (const r of ROTAS) {
    it(r, async () => {
      const w = await abrir(r)
      for (const img of w.findAll('img')) expect(img.attributes('alt'), img.attributes('src')).toBeDefined()
    })
  }
})
